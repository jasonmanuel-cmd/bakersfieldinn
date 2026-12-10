const propertyId = "91091b5b-df60-447b-b2c7-b77120e1d875";

function hotelKeyDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12)).toUTCString();
}

export function bookingUrl(from, to, guests, roomName) {
  const params = new URLSearchParams({
    pc: "1273",
    property_id: propertyId,
    url: "https://bakersfieldinn.com/#/",
  });

  if (from && to) {
    params.set("from", hotelKeyDate(from));
    params.set("to", hotelKeyDate(to));
    params.set("guests", String(guests));
    params.set("skip_search", "true");
  }

  if (roomName) params.set("rn", roomName);

  return `https://booking.hotelkeyapp.com/#/?${params}`;
}
