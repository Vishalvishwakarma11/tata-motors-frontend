export const isLightColor = (color) => {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  context.fillStyle = color;
  const computedColor = context.fillStyle;
  const hex = computedColor.replace("#", "");
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.8;
};

export const cities = [
  "BANSWARA",
  "JAIPUR",
  "UDAIPUR",
  "JODHPUR",
  "MUMBAI",
  "DELHI",
  "PUNE",
  "LUCKNOW",
];

export const dealerships = [
  {
    id: 1,
    name: "Allied Motors",
    phone: "+2304012900",
    email: "info@alliedmotors.co",
    address: "Allied Motors,Tata Motors, State House Ave, Moka, Mauritius",
    openingHours: {
      weekdays: "7.30 AM to 6 PM",
      sunday: "Closed",
    },
    position: {
      lat: -20.2275552,
      lng: 57.4970877,
    },
  },
];
