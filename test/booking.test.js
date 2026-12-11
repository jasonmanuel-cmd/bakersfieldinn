import test from "node:test";
import assert from "node:assert/strict";
import { bookingUrl } from "../src/booking.js";

test("availability handoff uses the hotel's live booking route and selected stay", () => {
  const url = bookingUrl("2026-12-15", "2026-12-17", 3);
  const [base, query] = url.split("?");
  const params = new URLSearchParams(query);

  assert.equal(base, "https://booking.hotelkeyapp.com/#/");
  assert.equal(params.get("pc"), "1273");
  assert.equal(
    params.get("property_id"),
    "91091b5b-df60-447b-b2c7-b77120e1d875",
  );
  assert.equal(params.get("from"), "Tue, 15 Dec 2026 12:00:00 GMT");
  assert.equal(params.get("to"), "Thu, 17 Dec 2026 12:00:00 GMT");
  assert.equal(params.get("guests"), "3");
  assert.equal(params.get("skip_search"), "true");
});

test("room links select the exact HotelKey room name", () => {
  const url = bookingUrl(undefined, undefined, undefined, "Standard Queen Non-Smoking");
  assert.ok(url.startsWith("https://booking.hotelkeyapp.com/#/?"));
  const params = new URLSearchParams(url.split("?")[1]);
  assert.equal(params.has("from"), false);
  assert.equal(params.get("rn"), "Standard Queen Non-Smoking");
});
