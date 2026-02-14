import HomeScreen from '../screens/HomeScreen/HomeScreen';
import WishlistScreen from '../screens/Wishlist/Wishlist';
import CartScreen from '../screens/CartScreen/CartScreen';
import DownloadsScreen from '../screens/DownloadScreen/DownloadScreen';
import Category from '../screens/CategoryScreen/Category'
import Myprofile from '../screens/ProfileScreen/ProfileTabs/Myprofile';


import ProfileScreen from '../screens/ProfileScreen/ProfileScrren';
import MyOrders from '../screens/ProfileScreen/ProfileTabs/MyOrders';
import HelpCenter from '../screens/HelpCenterScreen/HelpCenter';
import ChangePassword from '../screens/ProfileScreen/ProfileTabs/NewPassword';
import ContactUs from '../screens/ProfileScreen/ProfileTabs/ContactUs';
import ProductScreen from '../screens/ProductScreen/ProductScreen';
import DesignScreen from '../screens/DeisgnsScreen/DesignScreen';
import BillingScreen from '../screens/BillingScreen/BillingScreen';
import SearchScreen from '../screens/SearchScreen/SearchScreen';
import CheckoutScreen from '../screens/CheckoutScreen/CheckoutScreen'
import InfoScreen from '../screens/ProfileScreen/ProfileTabs/InfoScreen';
import WalletScreen from '../screens/ProfileScreen/ProfileTabs/WalletScreen';
export const tabScreens = [
  {
    name: 'Home',
    icon: ['home-outline', 'home'],
    stack: [
      { name: 'HomeMain', component: HomeScreen },
      { name: 'Designs', component: DesignScreen },
      { name: 'HelpCenter', component: HelpCenter },

      { name: 'Category', component: Category },
      { name: 'BillingScreen', component: BillingScreen },
      { name: 'ProductScreen', component: ProductScreen },
      { name: 'SearchScreen', component: SearchScreen },
      { name: 'CheckoutScreen', component: CheckoutScreen },

    ],
  },
  {
    name: 'Wishlist',
    icon: ['heart-outline', 'heart'],
    stack: [
      { name: 'WishlistMain', component: WishlistScreen },
      { name: 'SearchScreen', component: SearchScreen },
      { name: 'ProductScreen', component: ProductScreen },
    ],
  },
  {
    name: 'Cart',
    icon: ['cart-outline', 'cart'],
    stack: [
      { name: 'CartMain', component: CartScreen },
      { name: 'SearchScreen', component: SearchScreen },
      { name: 'ProductScreen', component: ProductScreen },
      // { name: 'BillingScreen', component: BillingScreen },
      { name: 'CheckoutScreen', component: CheckoutScreen },

    ],
  },
  {
    name: 'Downloads',
    icon: ['download-outline', 'download'],
    stack: [
      { name: 'DownloadsMain', component: DownloadsScreen },
      { name: 'SearchScreen', component: SearchScreen }
    ],
  },
  {
    name: 'Profile',
    icon: ['person-outline', 'person'],
    stack: [
      { name: 'ProfileMain', component: ProfileScreen },
      { name: 'MyProfile', component: Myprofile },
      { name: 'MyOrders', component: MyOrders },
      { name: 'ChangePassword', component: ChangePassword },
      { name: 'HelpCenter', component: HelpCenter },
      { name: 'ContactUs', component: ContactUs },
      { name: 'SearchScreen', component: SearchScreen },
      { name: 'ProductScreen', component: ProductScreen },
      { name: 'InfoScreen', component: InfoScreen },
      { name: 'Wallet', component: WalletScreen }

    ],
  },
];
