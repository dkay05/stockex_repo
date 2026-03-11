import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/about/About'
import PropFirm from './pages/prop-firm/Prop-firm'
import Partnership from './pages/partnership/Partnership'
import Contact from './pages/contact/Contact'
import Blog from './pages/blog/Blog'
import Careers from './pages/careers/Careers'
import Markets from './pages/markets/Markets'
import Accounts from './pages/accounts/Accounts'
import UserAccount from './pages/accounts/UserAccount'
import DemoAccount from './pages/accounts/DemoAccount'
import DemoTrading from './pages/demo-trading/DemoTrading'
import BrokerProgram from './pages/broker-program/BrokerProgram'
import StocksMarket from './pages/markets/stocks/Stocks'
import ForexMarket from './pages/markets/forex/Forex'
import IndicesMarket from './pages/markets/indices/Indices'
import CommoditiesMarket from './pages/markets/commodities/Commodities'
import CurrencyMarket from './pages/markets/currency/Currency'
import MetalsMarket from './pages/markets/metals/Metals'
import CfdsMarket from './pages/markets/cfds/Cfds'
import BrokerageCalculator from './pages/tools/BrokerageCalculator'
import ProfitLossCalculator from './pages/tools/ProfitLossCalculator'
import MarginCalculator from './pages/tools/MarginCalculator'
import MarketHeatmap from './pages/tools/MarketHeatmap'
import PrivacyPolicy from './pages/legal/PrivacyPolicy'
import TermsConditions from './pages/legal/TermsConditions'
import RiskDisclosure from './pages/legal/RiskDisclosure'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/markets" element={<Markets />} />
      <Route path="/markets/stocks" element={<StocksMarket />} />
      <Route path="/markets/forex" element={<ForexMarket />} />
      <Route path="/markets/indices" element={<IndicesMarket />} />
      <Route path="/markets/commodities" element={<CommoditiesMarket />} />
      <Route path="/markets/currency" element={<CurrencyMarket />} />
      <Route path="/markets/metals" element={<MetalsMarket />} />
      <Route path="/markets/cfds" element={<CfdsMarket />} />
      <Route path="/accounts" element={<Accounts />} />
      <Route path="/accounts/user" element={<UserAccount />} />
      <Route path="/accounts/demo" element={<DemoAccount />} />
      <Route path="/demo-trading" element={<DemoTrading />} />
      <Route path="/broker-program" element={<BrokerProgram />} />
      <Route path="/partnership" element={<Partnership />} />
      <Route path="/prop-firm" element={<PropFirm />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/legal/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/legal/terms-and-conditions" element={<TermsConditions />} />
      <Route path="/legal/risk-disclosure" element={<RiskDisclosure />} />
      <Route path="/tools/brokerage-calculator" element={<BrokerageCalculator />} />
      <Route path="/tools/profit-loss-calculator" element={<ProfitLossCalculator />} />
      <Route path="/tools/margin-calculator" element={<MarginCalculator />} />
      <Route path="/tools/market-heatmap" element={<MarketHeatmap />} />
    </Routes>
  )
}

export default App
