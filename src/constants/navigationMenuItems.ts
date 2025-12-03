export type NavigationMenuItem = {
  labelKey: string;
  href: string;
};

const navigationMenuItems: NavigationMenuItem[] = [
  {
    labelKey: "navigation.aboutUs",
    href: "/about-us",
  },
  {
    labelKey: "navigation.chocolateCoveredFruits",
    href: "/chocolate-covered-fruits",
  },
  {
    labelKey: "navigation.whereToBuy",
    href: "/where-to-buy",
  },
  {
    labelKey: "navigation.contactUs",
    href: "/contact-us",
  },
];

export default navigationMenuItems;
