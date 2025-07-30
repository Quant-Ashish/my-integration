import logoImage from '../assets/images/updated/QLogo.png';
import theme from '../constants/theme';

export const headerJson = {
  logo: {
    logourl: logoImage,
    width: theme?.s170,
    height: theme?.s31,
    navigateTo: '/',
    alt: 'QuantiqueLogo',
  },
  navigation: [
    {
      id: 1,
      label: 'Dashboard',
      href: '/',
      hasDropdown: false,
    },
    {
      id: 2,
      label: 'Service',
      href: '/',
      hasDropdown: false,
    },
    {
      id: 3,
      label: 'About Us',
      href: '/',
      hasDropdown: false,
    },
    {
      id: 4,
      label: 'Support',
      href: '/',
      hasDropdown: false,
    },
  ],
  icons: {
    menuOpen: 'FaTimes',
    menuClosed: 'FaBars',
    dropdown: 'FaChevronDown',
    search: 'FaSearch',
    // FaBell: 'FaBell',
  },

  signIn: {
    icon: 'FaUser',
    label: 'Sign In',
  },
  language: {
    default: 'EN',
    alt: 'UK Flag',
  },
  styles: {
    backgroundColor: '#fff',
    hoverColor: '#007bff',
    usericonHover: '#fff',
  },
  rightHeader: [
    {
      id: 1,
      type: 'times',
      flag: 'countryFlag',
      label: 'EN',
      // FaBell: 'FaBell',
    },
    {
      id: 2,
      type: 'icon',
      icon: 'FaBell',
    },

    {
      id: 3,
      type: 'language',
      flag: 'countryFlag',
      label: 'EN',
    },
    {
      id: 4,
      type: 'button',
      label: 'Sign In',
      icon: 'FaUser',
      navigateTo: '/login',
    },
  ],
};
