import CartPage from '~/pages/CartPage/CartPage';
import HomePage from '../pages/HomePage/HomePage';
import ProductPage from '../pages/ProductPage/ProductPage';
import CategoryPage from '~/pages/CategoryPage/CategoryPage';
import PayPage from '~/pages/PayPage/PayPage';
import LoginPage from '~/pages/LoginPage/LoginPage';
import RegisterPage from '~/pages/RegisterPage/RegisterPage';
import EditAccountPage from '~/pages/EditAccountPage/EditAccountPage';
import AddressPage from '~/pages/AddressPage/AddressPage';
import PurchaseHistoryPage from '~/pages/PurchaseHistoryPage/PurchaseHistoryPage';
import ViewedPage from '~/pages/ViewedPage/ViewedPage';
import DiscountPage from '~/pages/DiscountPage/DiscountPage';
import LookUpPage from '~/pages/LookUpPage/LookUpPage';
import NotFoundPage from '~/pages/NotFoundPage/NotFoundPage';
import ProfilePage from '~/pages/ProfilePage/ProfilePage';
import PasswordPage from '~/pages/PasswordPage/PasswordPage';
import ShopPage from '~/pages/ShopPage/ShopPage';
import WalletHistory from '~/pages/WalletHistory/WalletHistory';
import TransactionHistory from '~/pages/TransactionHistory/TransactionHistory';
import NewPage from '~/pages/NewPage/NewPage';
import SystemPage from '~/pages/SystemPage/SystemPage';
import InstallmentConsultation from '~/pages/InstallmentConsultation/InstallmentConsultation';
import ResetPasswordPage from '~/pages/ResetPasswordPage/ResetPasswordPage';
import AboutUsPage from '~/pages/AboutUsPage/AboutUsPage';
import SupportPage from '~/pages/SupportPage/SupportPage';
import { policy } from '~/constants';
import EquityPage from '~/pages/EquityPage/EquityPage';
import NotificationPage from '~/pages/NotificationPage/NotificationPage';

const publicRoutes = [
    {
        path: '/',
        component: HomePage,
    },
    {
        path: '/product/:search_text/:id',
        component: ProductPage,
    },
    {
        path: '/cart',
        component: CartPage,
    },
    {
        path: '/shop/:slug/:id',
        component: CategoryPage,
    },
    {
        path: '/shop/:slug/:id/:idSub',
        component: CategoryPage,
    },
    // {
    //     path: '/shop/:slug/:id',
    //     component: SubCategoryPage,
    // },
    {
        path: '/sign-in',
        component: LoginPage,
    },
    {
        path: '/sign-up',
        component: RegisterPage,
    },
    {
        path: '/reset-password',
        component: ResetPasswordPage,
    },
    // {
    //     path: '/warranty-center',
    //     component: NewPage,
    // },
    // {
    //     path: '/regulatory-policy',
    //     component: NewPage,
    // },
    // {
    //     path: '/privacy-policy',
    //     component: NewPage,
    // },
    ...policy.map((item) => ({
        path: item.link,
        component: NewPage,
    })),
    {
        path: '/installment-consultation',
        component: InstallmentConsultation,
    },
    {
        path: '/search',
        component: ShopPage,
    },
    {
        path: '/news/:slug/:id',
        component: NewPage,
    },
    {
        path: '/about-us',
        component: AboutUsPage,
    },
    {
        path: '/support',
        component: SupportPage,
    },
    {
        path: '/*',
        component: NotFoundPage,
    },
];

const privateRoutes = [
    {
        path: '/checkout',
        component: PayPage,
    },
    {
        path: '/account/edit-account',
        component: EditAccountPage,
        account: true,
    },
    {
        path: '/account/address',
        component: AddressPage,
        account: true,
    },
    {
        path: '/account/orders',
        component: PurchaseHistoryPage,
        account: true,
    },
    {
        path: '/account/history-wallet',
        component: WalletHistory,
        account: true,
    },
    {
        path: '/account/history-transaction',
        component: TransactionHistory,
        account: true,
    },
    {
        path: '/account/viewed',
        component: ViewedPage,
        account: true,
    },
    {
        path: '/account/system',
        component: SystemPage,
        account: true,
    },
    {
        path: '/account/discount',
        component: DiscountPage,
        account: true,
    },
    {
        path: '/account/look-up-orders',
        component: LookUpPage,
        account: true,
    },
    {
        path: '/account/change-password',
        component: PasswordPage,
        account: true,
    },
    {
        path: '/account',
        component: ProfilePage,
        account: true,
    },
    {
        path: '/account/equity',
        component: EquityPage,
        account: true,
    },
    {
        path: '/account/notifications',
        component: NotificationPage,
        account: true,
    },
];

export { publicRoutes, privateRoutes };
