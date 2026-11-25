export const packages = [
  {
    id: "google",
    name: "Google Reklamları",
    description: "Google’da verdiğiniz hizmeti arayanlar sizi bulsun.",
    example: "Örneğin, yakınında oto tamircisi arayan biri.",
    fee: "12.000 TL",
    total: "17.000–18.000",
  },
  {
    id: "meta",
    name: "Instagram ve Facebook",
    description: "Yakınınızdaki kişiler reklamınızı görüp size yazabilsin.",
    example: "Örneğin, fiyatını merak ettiği ürününüzü mesajla sorsun.",
    fee: "9.000 TL",
    total: "14.000–15.000",
  },
];

export const interestOptions = [
  ...packages.map(({ id, name }) => ({ id, name })),
  { id: "website", name: "Web sitesi" },
];
