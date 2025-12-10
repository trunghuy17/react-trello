import { Layout } from "antd";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import Report from "./pages/report/Report";

const { Header, Content, Footer } = Layout;

function App() {
  return (
    <>
      <Layout>
        <Header
          style={{ display: "flex", alignItems: "center", color: "#fff" }}
          className="header-container"
        >
          <div className="header_logo"></div>
        </Header>
        <br />
        <br />
        <Content style={{ padding: "0 48px" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/report" element={<Report />} />
          </Routes>
        </Content>
        <Footer style={{ textAlign: "center" }}>
          Ant Design ©{new Date().getFullYear()} Created by Ant UED
        </Footer>
      </Layout>
    </>
  );
}

export default App;
