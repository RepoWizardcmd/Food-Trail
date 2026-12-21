import argparse
import json
import math
from pathlib import Path

try:
    import osmium
except ImportError as exc:
    raise SystemExit("Install PyOsmium with `py -3.12 -m pip install osmium`.") from exc


AREAS = {
    "malad": (19.170, 72.825, 19.197, 72.875),
    "kandivali": (19.197, 72.825, 19.220, 72.875),
    "borivali": (19.220, 72.830, 19.255, 72.875),
}
AMENITIES = {"fast_food", "restaurant", "cafe", "food_court", "ice_cream"}
SHOPS = {"bakery", "sweets", "confectionery"}
ATTRIBUTION = "OpenStreetMap contributors (ODbL)"


def area_for(lat, lon):
    for name, (south, west, north, east) in AREAS.items():
        if south <= lat < north and west <= lon <= east:
            return name
    return None


def place_record(tags, osm_type, osm_id, points):
    name = tags.get("name")
    amenity = tags.get("amenity")
    shop = tags.get("shop")
    kind = amenity if amenity in AMENITIES else shop if shop in SHOPS else None
    if not name or kind is None:
        return None

    coordinates = list(points)
    if not coordinates:
        return None
    latitudes = [point[0] for point in coordinates]
    longitudes = [point[1] for point in coordinates]
    if not all(math.isfinite(value) for value in latitudes + longitudes):
        return None

    # Use the bounding-box center, matching Overpass's `out center` output.
    lat = (min(latitudes) + max(latitudes)) / 2
    lon = (min(longitudes) + max(longitudes)) / 2
    area = area_for(lat, lon)
    if area is None:
        return None

    return {
        "id": f"osm-{osm_type}{osm_id}",
        "name": name,
        "area": area,
        "city": "mumbai",
        "lat": lat,
        "lng": lon,
        "kind": kind,
        "cuisine": tags.get("cuisine"),
        "vegetarian": True if tags.get("diet:vegetarian") == "only" else None,
        "source": ATTRIBUTION,
    }


class PlaceHandler(osmium.SimpleHandler):
    def __init__(self):
        super().__init__()
        self.places = []
        self.invalid_locations = 0

    def node(self, node):
        place = place_record(node.tags, "n", node.id, [(node.lat, node.lon)])
        if place:
            self.places.append(place)

    def way(self, way):
        if way.is_closed() or not self._has_food_name(way.tags):
            return
        try:
            points = [(node.lat, node.lon) for node in way.nodes]
        except osmium.InvalidLocationError:
            self.invalid_locations += 1
            return
        place = place_record(way.tags, "w", way.id, points)
        if place:
            self.places.append(place)

    def area(self, area):
        if not self._has_food_name(area.tags):
            return
        try:
            points = [
                (node.lat, node.lon)
                for ring in area.outer_rings()
                for node in ring
            ]
        except osmium.InvalidLocationError:
            self.invalid_locations += 1
            return
        osm_type = "w" if area.from_way() else "r"
        place = place_record(area.tags, osm_type, area.orig_id(), points)
        if place:
            self.places.append(place)

    @staticmethod
    def _has_food_name(tags):
        return bool(tags.get("name")) and (
            tags.get("amenity") in AMENITIES or tags.get("shop") in SHOPS
        )


def main():
    parser = argparse.ArgumentParser(
        description="Extract named food places in Malad, Kandivali, and Borivali from an OSM PBF file."
    )
    parser.add_argument("input_pbf", type=Path)
    parser.add_argument("--output", type=Path, default=Path("data/places.json"))
    args = parser.parse_args()
    if not args.input_pbf.is_file():
        parser.error(f"OSM PBF file does not exist: {args.input_pbf}")

    handler = PlaceHandler()
    handler.apply_file(str(args.input_pbf), locations=True, idx="flex_mem")
    if not handler.places:
        raise RuntimeError("No matching named food places were found in the target areas.")

    handler.places.sort(key=lambda place: (place["area"], place["name"].casefold(), place["id"]))
    args.output.parent.mkdir(parents=True, exist_ok=True)
    temporary_output = args.output.with_suffix(args.output.suffix + ".tmp")
    with temporary_output.open("w", encoding="utf-8") as output:
        json.dump(handler.places, output, ensure_ascii=False, indent=2)
        output.write("\n")
    temporary_output.replace(args.output)

    counts = {area: 0 for area in AREAS}
    for place in handler.places:
        counts[place["area"]] += 1
    print(f"Saved {len(handler.places)} places to {args.output}")
    print("By area: " + ", ".join(f"{area}={count}" for area, count in counts.items()))
    if handler.invalid_locations:
        print(f"Skipped {handler.invalid_locations} features with incomplete geometry.")


if __name__ == "__main__":
    main()
