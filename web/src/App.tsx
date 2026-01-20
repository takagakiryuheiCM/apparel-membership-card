import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { TopPage } from "./features/top/TopPage";
import { UserRegistrationPage } from "./features/user-registration/UserRegistrationPage";
import { ShopListPage } from "./features/shop-list/ShopListPage";
import { ShopDetailPage } from "./features/shop-detail/ShopDetailPage";
import { MembershipCardListPage } from "./features/membership-card/MembershipCardListPage";
import { MembershipCardDetailPage } from "./features/membership-card/MembershipCardDetailPage";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<TopPage />} />
          <Route path="/user-registration" element={<UserRegistrationPage />} />
          <Route path="/shops" element={<ShopListPage />} />
          <Route path="/shops/:shopCode" element={<ShopDetailPage />} />
          <Route path="/membership-cards" element={<MembershipCardListPage />} />
          <Route
            path="/membership-cards/:cardId"
            element={<MembershipCardDetailPage />}
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
