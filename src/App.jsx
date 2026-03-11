import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/about/About'
import PropFirm from './pages/prop-firm/Prop-firm'
import Partnership from './pages/partnership/Partnership'
import Contact from './pages/contact/Contact'
import Blog from './pages/blog/Blog'
import Legal from './pages/legal/Legal'
import Markets from './pages/markets/Markets'
import Accounts from './pages/accounts/Accounts'
import DemoTrading from './pages/demo-trading/DemoTrading'
import BrokerProgram from './pages/broker-program/BrokerProgram'
import ForexMarket from './pages/markets/forex/Forex'
import IndicesMarket from './pages/markets/indices/Indices'
import CommoditiesMarket from './pages/markets/commodities/Commodities'
import MetalsMarket from './pages/markets/metals/Metals'
import CfdsMarket from './pages/markets/cfds/Cfds'
import BrokerageCalculator from './pages/tools/BrokerageCalculator'
import ProfitLossCalculator from './pages/tools/ProfitLossCalculator'
import MarginCalculator from './pages/tools/MarginCalculator'
import MarketHeatmap from './pages/tools/MarketHeatmap'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/markets" element={<Markets />} />
      <Route path="/accounts" element={<Accounts />} />
      <Route path="/demo-trading" element={<DemoTrading />} />
      <Route path="/broker-program" element={<BrokerProgram />} />
      <Route path="/partnership" element={<Partnership />} />
      <Route path="/prop-firm" element={<PropFirm />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/legal/*" element={<Legal />} />
      <Route path="/markets/stocks" element={<Markets />} />
      <Route path="/markets/forex" element={<ForexMarket />} />
      <Route path="/markets/indices" element={<IndicesMarket />} />
      <Route path="/markets/commodities" element={<CommoditiesMarket />} />
      <Route path="/markets/metals" element={<MetalsMarket />} />
      <Route path="/markets/cfds" element={<CfdsMarket />} />
      <Route path="/markets/currency" element={<Markets />} />
      <Route path="/tools/brokerage-calculator" element={<BrokerageCalculator />} />
      <Route path="/tools/profit-loss-calculator" element={<ProfitLossCalculator />} />
      <Route path="/tools/margin-calculator" element={<MarginCalculator />} />
      <Route path="/tools/market-heatmap" element={<MarketHeatmap />} />
    </Routes>
  )
}

export default App
