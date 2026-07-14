
# Open-Meteo API — Documentation Summary (used in this project)

Source: https://open-meteo.com/en/docs

This project (`apiweather.js`) calls the **Weather Forecast API's** `current_weather`
endpoint. It's a free, no-signup, no-API-key weather API — good for learning/hobby
projects. An `apikey` is only required for the paid **commercial** tier; the
**non-commercial** tier used here has no key and (per the docs) no hard rate limit,
just a fair-use request cadence.

## Endpoint used

```
GET https://api.open-meteo.com/v1/forecast
```

## Query parameters used in this project

| Param            | Value / Example      | Meaning                                              |
|-------------------|-----------------------|-------------------------------------------------------|
| `latitude`         | required, float      | Latitude in WGS84 decimal degrees                     |
| `longitude`        | required, float      | Longitude in WGS84 decimal degrees                     |
| `current_weather`  | `true`                | Include a `current_weather` object in the response instead of (or in addition to) multi-day forecast arrays |

Full request built in `apiweather.js`:
```
https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true
```

## What `current_weather=true` returns

```json
"current_weather": {
  "temperature": 24.6,
  "windspeed": 11.3,
  "winddirection": 202,
  "weathercode": 3,
  "is_day": 1,
  "time": "2026-07-09T12:00"
}
```

| Field           | Meaning                                                        |
|------------------|------------------------------------------------------------------|
| `temperature`    | Current air temperature, 2 m above ground, in °C (default unit)  |
| `windspeed`      | Current wind speed, 10 m above ground, in km/h (default unit)    |
| `winddirection`  | Wind direction in degrees (0–360°)                                |
| `weathercode`    | WMO weather code (integer) describing sky/precip condition        |
| `is_day`         | `1` if it's daytime, `0` if nighttime (not currently used in this app) |
| `time`           | ISO 8601 timestamp of the observation, in the location's local time |

This app reads `temperature`, `windspeed`, `winddirection`, `weathercode`, and `time`
straight from `data.current_weather` and renders them in `script.js`.

## Note: `current_weather` vs `current`

Open-Meteo's newer docs favor a `current` parameter (a comma-separated list like
`current=temperature_2m,wind_speed_10m,...`) which lets you pick exactly which
fields to fetch and supports more of them (humidity, precipitation, cloud cover,
pressure, gusts, etc.). `current_weather=true` (used here) is the older, simpler
flag — it's still supported but returns a fixed, smaller set of fields shown above.

## Default units (no `&unit=` params were set)

- Temperature → Celsius
- Wind speed → km/h
- Time → ISO 8601, local time for the given coordinates

## Weather codes (`weathercode`)

Numeric WMO codes, e.g.:
- `0` = Clear sky
- `1–3` = Mainly clear / partly cloudy / overcast
- `45, 48` = Fog
- `51–67` = Drizzle / rain
- `71–77` = Snow
- `80–82` = Rain showers
- `95–99` = Thunderstorm

(Full table is in the docs; this app displays the raw code number rather than
mapping it to text.)

## Related API also used in this project

Geocoding (turning a city name into `lat`/`lon`) is **not** Open-Meteo — it's a
separate service, **Nominatim (OpenStreetMap)**, called in `apicity.js`:
```
https://nominatim.openstreetmap.org/search?q=${cityName}&format=json&limit=1
```
Open-Meteo does offer its own free Geocoding API
(`https://geocoding-api.open-meteo.com/v1/search`) as an alternative, but this
project uses Nominatim instead.


# Difference: Claude's summary vs. the live docs page

I saw only a few weather fields like temperature, wind speed, wind direction, weather code, is_day, and time. The latest documentation allows you to request many more weather details, such as humidity, rain, snow, cloud cover, pressure, wind gusts, and more.

