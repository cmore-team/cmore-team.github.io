import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import AnzanPage from './pages/app/anzan/AnzanPage'
import AnzanPrivacy from './pages/app/anzan/Privacy'
import AnzanSupport from './pages/app/anzan/Support'
import CatchNotePrivacy from './pages/app/catchnote/Privacy'
import LaborformPrivacy from './pages/app/laborform/Privacy'
import LaborformSupport from './pages/app/laborform/Support'
import CrosslinePrivacy from './pages/app/crossline/Privacy'
import IdphotoPrivacy from './pages/app/idphoto/Privacy'
import IdphotoSupport from './pages/app/idphoto/Support'
import PromptvaultPrivacy from './pages/app/promptvault/Privacy'
import PromptvaultSupport from './pages/app/promptvault/Support'
import GeckonotePrivacy from './pages/app/geckonote/Privacy'
import GeckonoteSupport from './pages/app/geckonote/Support'
import ReceiptcsvPrivacy from './pages/app/receiptcsv/Privacy'
import ReceiptcsvSupport from './pages/app/receiptcsv/Support'
import BillformPrivacy from './pages/app/billform/Privacy'
import BillformSupport from './pages/app/billform/Support'
import InkframePrivacy from './pages/app/inkframe/Privacy'
import InkframeSupport from './pages/app/inkframe/Support'
import QrbrandPrivacy from './pages/app/qrbrand/Privacy'
import QrbrandSupport from './pages/app/qrbrand/Support'
import SubsledgerPrivacy from './pages/app/subsledger/Privacy'
import SubsledgerSupport from './pages/app/subsledger/Support'
import PressuretrackPrivacy from './pages/app/pressuretrack/Privacy'
import PressuretrackSupport from './pages/app/pressuretrack/Support'
import WattcalcPrivacy from './pages/app/wattcalc/Privacy'
import WattcalcSupport from './pages/app/wattcalc/Support'
import LoanplanPrivacy from './pages/app/loanplan/Privacy'
import LoanplanSupport from './pages/app/loanplan/Support'
import LanbeamPage from './pages/app/lanbeam/LanbeamPage'
import LanbeamPrivacy from './pages/app/lanbeam/Privacy'
import LanbeamSupport from './pages/app/lanbeam/Support'
import MinesweeperPrivacy from './pages/app/minesweeper/Privacy'
import MinesweeperSupport from './pages/app/minesweeper/Support'
import MinesweeperShare from './pages/app/minesweeper/Share'
import LightWindowPrivacy from './pages/app/light-window/Privacy'
import LightWindowSupport from './pages/app/light-window/Support'
import ParcelfitPrivacy from './pages/app/parcelfit/Privacy'
import ParcelfitSupport from './pages/app/parcelfit/Support'
import WeightgraphPrivacy from './pages/app/weightgraph/Privacy'
import WeightgraphSupport from './pages/app/weightgraph/Support'
import LedboardPrivacy from './pages/app/ledboard/Privacy'
import LedboardSupport from './pages/app/ledboard/Support'
import RoomfitPrivacy from './pages/app/roomfit/Privacy'
import RoomfitSupport from './pages/app/roomfit/Support'
import SealpadPrivacy from './pages/app/sealpad/Privacy'
import SealpadSupport from './pages/app/sealpad/Support'
import KeepfewPrivacy from './pages/app/keepfew/Privacy'
import KeepfewSupport from './pages/app/keepfew/Support'
import CleantunerPrivacy from './pages/app/cleantuner/Privacy'
import CleantunerSupport from './pages/app/cleantuner/Support'
import OffmemoPrivacy from './pages/app/offmemo/Privacy'
import OffmemoSupport from './pages/app/offmemo/Support'
import LinelensPrivacy from './pages/app/linelens/Privacy'
import LinelensSupport from './pages/app/linelens/Support'
import CutplanPrivacy from './pages/app/cutplan/Privacy'
import CutplanSupport from './pages/app/cutplan/Support'
import DecibellabPrivacy from './pages/app/decibellab/Privacy'
import DecibellabSupport from './pages/app/decibellab/Support'
import RingcutPrivacy from './pages/app/ringcut/Privacy'
import RingcutSupport from './pages/app/ringcut/Support'
import BakescalePrivacy from './pages/app/bakescale/Privacy'
import BakescaleSupport from './pages/app/bakescale/Support'
import PulsetabataPrivacy from './pages/app/pulsetabata/Privacy'
import PulsetabataSupport from './pages/app/pulsetabata/Support'
import ReadaloudPrivacy from './pages/app/readaloud/Privacy'
import ReadaloudSupport from './pages/app/readaloud/Support'
import LandplotPrivacy from './pages/app/landplot/Privacy'
import LandplotSupport from './pages/app/landplot/Support'
import RiseproofPrivacy from './pages/app/riseproof/Privacy'
import RiseproofSupport from './pages/app/riseproof/Support'
import RoamphrasePrivacy from './pages/app/roamphrase/Privacy'
import RoamphraseSupport from './pages/app/roamphrase/Support'
import DuskmixPrivacy from './pages/app/duskmix/Privacy'
import DuskmixSupport from './pages/app/duskmix/Support'
import RetaindeckPrivacy from './pages/app/retaindeck/Privacy'
import RetaindeckSupport from './pages/app/retaindeck/Support'
import SplitbandPrivacy from './pages/app/splitband/Privacy'
import SplitbandSupport from './pages/app/splitband/Support'
import PayloadlabPrivacy from './pages/app/payloadlab/Privacy'
import PayloadlabSupport from './pages/app/payloadlab/Support'
import PourdialPrivacy from './pages/app/pourdial/Privacy'
import PourdialSupport from './pages/app/pourdial/Support'
import SizebridgePrivacy from './pages/app/sizebridge/Privacy'
import SizebridgeSupport from './pages/app/sizebridge/Support'
import BarloadPrivacy from './pages/app/barload/Privacy'
import BarloadSupport from './pages/app/barload/Support'
import BalanceliftPrivacy from './pages/app/balancelift/Privacy'
import BalanceliftSupport from './pages/app/balancelift/Support'
import SunarcPrivacy from './pages/app/sunarc/Privacy'
import SunarcSupport from './pages/app/sunarc/Support'
import StitchgaugePrivacy from './pages/app/stitchgauge/Privacy'
import StitchgaugeSupport from './pages/app/stitchgauge/Support'
import ChordatlasPrivacy from './pages/app/chordatlas/Privacy'
import ChordatlasSupport from './pages/app/chordatlas/Support'
import QuotefolioPrivacy from './pages/app/quotefolio/Privacy'
import QuotefolioSupport from './pages/app/quotefolio/Support'
import SubnetcraftPrivacy from './pages/app/subnetcraft/Privacy'
import SubnetcraftSupport from './pages/app/subnetcraft/Support'
import PackledgerPrivacy from './pages/app/packledger/Privacy'
import PackledgerSupport from './pages/app/packledger/Support'
import TempogridPrivacy from './pages/app/tempogrid/Privacy'
import TempogridSupport from './pages/app/tempogrid/Support'
import MargindeskPrivacy from './pages/app/margindesk/Privacy'
import MargindeskSupport from './pages/app/margindesk/Support'
import JetshiftPrivacy from './pages/app/jetshift/Privacy'
import JetshiftSupport from './pages/app/jetshift/Support'
import ChromaspecPrivacy from './pages/app/chromaspec/Privacy'
import ChromaspecSupport from './pages/app/chromaspec/Support'
import FermentlogPrivacy from './pages/app/fermentlog/Privacy'
import FermentlogSupport from './pages/app/fermentlog/Support'
import VelodialPrivacy from './pages/app/velodial/Privacy'
import VelodialSupport from './pages/app/velodial/Support'
import SiteproofPrivacy from './pages/app/siteproof/Privacy'
import SiteproofSupport from './pages/app/siteproof/Support'
import ShipcheckPrivacy from './pages/app/shipcheck/Privacy'
import ShipcheckSupport from './pages/app/shipcheck/Support'
import ShiftloomPrivacy from './pages/app/shiftloom/Privacy'
import ShiftloomSupport from './pages/app/shiftloom/Support'
import UnitcartPrivacy from './pages/app/unitcart/Privacy'
import UnitcartSupport from './pages/app/unitcart/Support'
import GradecraftPrivacy from './pages/app/gradecraft/Privacy'
import GradecraftSupport from './pages/app/gradecraft/Support'
import TrailpacePrivacy from './pages/app/trailpace/Privacy'
import TrailpaceSupport from './pages/app/trailpace/Support'
import PagepacePrivacy from './pages/app/pagepace/Privacy'
import PagepaceSupport from './pages/app/pagepace/Support'
import AtmogaugePrivacy from './pages/app/atmogauge/Privacy'
import AtmogaugeSupport from './pages/app/atmogauge/Support'
import ScoretablePrivacy from './pages/app/scoretable/Privacy'
import ScoretableSupport from './pages/app/scoretable/Support'
import TracepanePrivacy from './pages/app/tracepane/Privacy'
import TracepaneSupport from './pages/app/tracepane/Support'
import ModutilePrivacy from './pages/app/modutile/Privacy'
import ModutileSupport from './pages/app/modutile/Support'
import LunediaryPrivacy from './pages/app/lunediary/Privacy'
import LunediarySupport from './pages/app/lunediary/Support'
import EvenfarePrivacy from './pages/app/evenfare/Privacy'
import EvenfareSupport from './pages/app/evenfare/Support'
import TodaklogPrivacy from './pages/app/todaklog/Privacy'
import TodaklogSupport from './pages/app/todaklog/Support'
import JasocountPrivacy from './pages/app/jasocount/Privacy'
import JasocountSupport from './pages/app/jasocount/Support'
import HarutimesPrivacy from './pages/app/harutimes/Privacy'
import HarutimesSupport from './pages/app/harutimes/Support'
import StarmapPrivacy from './pages/app/starmap/Privacy'
import StarmapSupport from './pages/app/starmap/Support'
import ResumesheetPrivacy from './pages/app/resumesheet/Privacy'
import ResumesheetSupport from './pages/app/resumesheet/Support'
import BadasseugiPrivacy from './pages/app/badasseugi/Privacy'
import BadasseugiSupport from './pages/app/badasseugi/Support'
import ZipopenPrivacy from './pages/app/zipopen/Privacy'
import ZipopenSupport from './pages/app/zipopen/Support'
import HarukanjiPrivacy from './pages/app/harukanji/Privacy'
import HarukanjiSupport from './pages/app/harukanji/Support'
import Glowup75Privacy from './pages/app/glowup75/Privacy'
import Glowup75Support from './pages/app/glowup75/Support'
import HairprintPrivacy from './pages/app/hairprint/Privacy'
import HairprintSupport from './pages/app/hairprint/Support'
import ChatbookPrivacy from './pages/app/chatbook/Privacy'
import ChatbookSupport from './pages/app/chatbook/Support'
import OdologPrivacy from './pages/app/odolog/Privacy'
import OdologSupport from './pages/app/odolog/Support'
import SwingframePrivacy from './pages/app/swingframe/Privacy'
import SwingframeSupport from './pages/app/swingframe/Support'
import SolifeltPrivacy from './pages/app/solifelt/Privacy'
import SolifeltSupport from './pages/app/solifelt/Support'
import HaruHangulPage from './pages/app/haruhangul/HaruHangulPage'
import HaruhangulPrivacy from './pages/app/haruhangul/Privacy'
import HaruhangulSupport from './pages/app/haruhangul/Support'
import PdfpackPrivacy from './pages/app/pdfpack/Privacy'
import PdfpackSupport from './pages/app/pdfpack/Support'
import NuihakoPrivacy from './pages/app/nuihako/Privacy'
import NuihakoSupport from './pages/app/nuihako/Support'
import VidslimPrivacy from './pages/app/vidslim/Privacy'
import VidslimSupport from './pages/app/vidslim/Support'
import RollmeterPrivacy from './pages/app/rollmeter/Privacy'
import RollmeterSupport from './pages/app/rollmeter/Support'
import BlurshieldPrivacy from './pages/app/blurshield/Privacy'
import BlurshieldSupport from './pages/app/blurshield/Support'
import PanshelfPrivacy from './pages/app/panshelf/Privacy'
import PanshelfSupport from './pages/app/panshelf/Support'
import SeamlongPrivacy from './pages/app/seamlong/Privacy'
import SeamlongSupport from './pages/app/seamlong/Support'
import LeafluxPrivacy from './pages/app/leaflux/Privacy'
import LeafluxSupport from './pages/app/leaflux/Support'
import StillfastPrivacy from './pages/app/stillfast/Privacy'
import StillfastSupport from './pages/app/stillfast/Support'
import TallytrayPrivacy from './pages/app/tallytray/Privacy'
import TallytraySupport from './pages/app/tallytray/Support'
import ShieldPage from './pages/app/shield/ShieldPage'
import ShieldPrivacy from './pages/app/shield/Privacy'
import ShieldSupport from './pages/app/shield/Support'
import ProductGuide from './pages/app/field-guides/ProductGuide'
import CardGrove from './pages/app/cardgrove/CardGrove'
import SpanmarkPrivacy from './pages/app/spanmark/Privacy'
import SpanmarkSupport from './pages/app/spanmark/Support'
import AppIconGenerator from './pages/tools/AppIconGenerator'
import QrCodeGenerator from './pages/tools/QrCodeGenerator'
import IconResizer from './pages/tools/IconResizer'
import FeatureGraphicResizer from './pages/tools/FeatureGraphicResizer'
import NotFound from './pages/NotFound'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/app/anzan" element={<AnzanPage />} />
        <Route path="/app/anzan/privacy" element={<AnzanPrivacy />} />
        <Route path="/app/anzan/support" element={<AnzanSupport />} />
        <Route path="/app/catchnote/privacy" element={<CatchNotePrivacy />} />
        <Route path="/app/crossline/privacy" element={<CrosslinePrivacy />} />
        <Route path="/app/laborform/privacy" element={<LaborformPrivacy />} />
        <Route path="/app/laborform/support" element={<LaborformSupport />} />
        <Route path="/app/idphoto/privacy" element={<IdphotoPrivacy />} />
        <Route path="/app/idphoto/support" element={<IdphotoSupport />} />
        <Route path="/app/promptvault/privacy" element={<PromptvaultPrivacy />} />
        <Route path="/app/promptvault/support" element={<PromptvaultSupport />} />
        <Route path="/app/geckonote/privacy" element={<GeckonotePrivacy />} />
        <Route path="/app/geckonote/support" element={<GeckonoteSupport />} />
        <Route path="/app/receiptcsv/privacy" element={<ReceiptcsvPrivacy />} />
        <Route path="/app/receiptcsv/support" element={<ReceiptcsvSupport />} />
        <Route path="/app/billform/privacy" element={<BillformPrivacy />} />
        <Route path="/app/billform/support" element={<BillformSupport />} />
        <Route path="/app/inkframe/privacy" element={<InkframePrivacy />} />
        <Route path="/app/inkframe/support" element={<InkframeSupport />} />
        <Route path="/app/qrbrand/privacy" element={<QrbrandPrivacy />} />
        <Route path="/app/qrbrand/support" element={<QrbrandSupport />} />
        <Route path="/app/subsledger/privacy" element={<SubsledgerPrivacy />} />
        <Route path="/app/subsledger/support" element={<SubsledgerSupport />} />
        <Route path="/app/pressuretrack/privacy" element={<PressuretrackPrivacy />} />
        <Route path="/app/pressuretrack/support" element={<PressuretrackSupport />} />
        <Route path="/app/wattcalc/privacy" element={<WattcalcPrivacy />} />
        <Route path="/app/wattcalc/support" element={<WattcalcSupport />} />
        <Route path="/app/loanplan/privacy" element={<LoanplanPrivacy />} />
        <Route path="/app/loanplan/support" element={<LoanplanSupport />} />
        <Route path="/app/lanbeam" element={<LanbeamPage />} />
        <Route path="/app/lanbeam/privacy" element={<LanbeamPrivacy />} />
        <Route path="/app/lanbeam/support" element={<LanbeamSupport />} />
        <Route path="/app/minesweeper/privacy" element={<MinesweeperPrivacy />} />
        <Route path="/app/minesweeper/support" element={<MinesweeperSupport />} />
        <Route path="/app/minesweeper/share" element={<MinesweeperShare />} />
        <Route path="/app/light-window/privacy" element={<LightWindowPrivacy />} />
        <Route path="/app/light-window/support" element={<LightWindowSupport />} />
        <Route path="/app/parcelfit/privacy" element={<ParcelfitPrivacy />} />
        <Route path="/app/parcelfit/support" element={<ParcelfitSupport />} />
        <Route path="/app/weightgraph/privacy" element={<WeightgraphPrivacy />} />
        <Route path="/app/weightgraph/support" element={<WeightgraphSupport />} />
        <Route path="/app/ledboard/privacy" element={<LedboardPrivacy />} />
        <Route path="/app/ledboard/support" element={<LedboardSupport />} />
        <Route path="/app/roomfit/privacy" element={<RoomfitPrivacy />} />
        <Route path="/app/roomfit/support" element={<RoomfitSupport />} />
        <Route path="/app/sealpad/privacy" element={<SealpadPrivacy />} />
        <Route path="/app/sealpad/support" element={<SealpadSupport />} />
        <Route path="/app/keepfew/privacy" element={<KeepfewPrivacy />} />
        <Route path="/app/keepfew/support" element={<KeepfewSupport />} />
        <Route path="/app/cleantuner/privacy" element={<CleantunerPrivacy />} />
        <Route path="/app/cleantuner/support" element={<CleantunerSupport />} />
        <Route path="/app/offmemo/privacy" element={<OffmemoPrivacy />} />
        <Route path="/app/offmemo/support" element={<OffmemoSupport />} />
        <Route path="/app/linelens/privacy" element={<LinelensPrivacy />} />
        <Route path="/app/linelens/support" element={<LinelensSupport />} />
        <Route path="/app/cutplan/privacy" element={<CutplanPrivacy />} />
        <Route path="/app/cutplan/support" element={<CutplanSupport />} />
        <Route path="/app/decibellab/privacy" element={<DecibellabPrivacy />} />
        <Route path="/app/decibellab/support" element={<DecibellabSupport />} />
        <Route path="/app/ringcut/privacy" element={<RingcutPrivacy />} />
        <Route path="/app/ringcut/support" element={<RingcutSupport />} />
        <Route path="/app/bakescale/privacy" element={<BakescalePrivacy />} />
        <Route path="/app/bakescale/support" element={<BakescaleSupport />} />
        <Route path="/app/pulsetabata/privacy" element={<PulsetabataPrivacy />} />
        <Route path="/app/pulsetabata/support" element={<PulsetabataSupport />} />
        <Route path="/app/readaloud/privacy" element={<ReadaloudPrivacy />} />
        <Route path="/app/readaloud/support" element={<ReadaloudSupport />} />
        <Route path="/app/landplot/privacy" element={<LandplotPrivacy />} />
        <Route path="/app/landplot/support" element={<LandplotSupport />} />
        <Route path="/app/riseproof/privacy" element={<RiseproofPrivacy />} />
        <Route path="/app/riseproof/support" element={<RiseproofSupport />} />
        <Route path="/app/roamphrase/privacy" element={<RoamphrasePrivacy />} />
        <Route path="/app/roamphrase/support" element={<RoamphraseSupport />} />
        <Route path="/app/duskmix/privacy" element={<DuskmixPrivacy />} />
        <Route path="/app/duskmix/support" element={<DuskmixSupport />} />
        <Route path="/app/retaindeck/privacy" element={<RetaindeckPrivacy />} />
        <Route path="/app/retaindeck/support" element={<RetaindeckSupport />} />
        <Route path="/app/splitband/privacy" element={<SplitbandPrivacy />} />
        <Route path="/app/splitband/support" element={<SplitbandSupport />} />
        <Route path="/app/payloadlab/privacy" element={<PayloadlabPrivacy />} />
        <Route path="/app/payloadlab/support" element={<PayloadlabSupport />} />
        <Route path="/app/pourdial/privacy" element={<PourdialPrivacy />} />
        <Route path="/app/pourdial/support" element={<PourdialSupport />} />
        <Route path="/app/sizebridge/privacy" element={<SizebridgePrivacy />} />
        <Route path="/app/sizebridge/support" element={<SizebridgeSupport />} />
        <Route path="/app/barload/privacy" element={<BarloadPrivacy />} />
        <Route path="/app/barload/support" element={<BarloadSupport />} />
        <Route path="/app/balancelift/privacy" element={<BalanceliftPrivacy />} />
        <Route path="/app/balancelift/support" element={<BalanceliftSupport />} />
        <Route path="/app/sunarc/privacy" element={<SunarcPrivacy />} />
        <Route path="/app/sunarc/support" element={<SunarcSupport />} />
        <Route path="/app/stitchgauge/privacy" element={<StitchgaugePrivacy />} />
        <Route path="/app/stitchgauge/support" element={<StitchgaugeSupport />} />
        <Route path="/app/chordatlas/privacy" element={<ChordatlasPrivacy />} />
        <Route path="/app/chordatlas/support" element={<ChordatlasSupport />} />
        <Route path="/app/quotefolio/privacy" element={<QuotefolioPrivacy />} />
        <Route path="/app/quotefolio/support" element={<QuotefolioSupport />} />
        <Route path="/app/subnetcraft/privacy" element={<SubnetcraftPrivacy />} />
        <Route path="/app/subnetcraft/support" element={<SubnetcraftSupport />} />
        <Route path="/app/packledger/privacy" element={<PackledgerPrivacy />} />
        <Route path="/app/packledger/support" element={<PackledgerSupport />} />
        <Route path="/app/tempogrid/privacy" element={<TempogridPrivacy />} />
        <Route path="/app/tempogrid/support" element={<TempogridSupport />} />
        <Route path="/app/margindesk/privacy" element={<MargindeskPrivacy />} />
        <Route path="/app/margindesk/support" element={<MargindeskSupport />} />
        <Route path="/app/jetshift/privacy" element={<JetshiftPrivacy />} />
        <Route path="/app/jetshift/support" element={<JetshiftSupport />} />
        <Route path="/app/chromaspec/privacy" element={<ChromaspecPrivacy />} />
        <Route path="/app/chromaspec/support" element={<ChromaspecSupport />} />
        <Route path="/app/fermentlog/privacy" element={<FermentlogPrivacy />} />
        <Route path="/app/fermentlog/support" element={<FermentlogSupport />} />
        <Route path="/app/velodial/privacy" element={<VelodialPrivacy />} />
        <Route path="/app/velodial/support" element={<VelodialSupport />} />
        <Route path="/app/siteproof/privacy" element={<SiteproofPrivacy />} />
        <Route path="/app/siteproof/support" element={<SiteproofSupport />} />
        <Route path="/app/shipcheck/privacy" element={<ShipcheckPrivacy />} />
        <Route path="/app/shipcheck/support" element={<ShipcheckSupport />} />
        <Route path="/app/shiftloom/privacy" element={<ShiftloomPrivacy />} />
        <Route path="/app/shiftloom/support" element={<ShiftloomSupport />} />
        <Route path="/app/unitcart/privacy" element={<UnitcartPrivacy />} />
        <Route path="/app/unitcart/support" element={<UnitcartSupport />} />
        <Route path="/app/gradecraft/privacy" element={<GradecraftPrivacy />} />
        <Route path="/app/gradecraft/support" element={<GradecraftSupport />} />
        <Route path="/app/trailpace/privacy" element={<TrailpacePrivacy />} />
        <Route path="/app/trailpace/support" element={<TrailpaceSupport />} />
        <Route path="/app/pagepace/privacy" element={<PagepacePrivacy />} />
        <Route path="/app/pagepace/support" element={<PagepaceSupport />} />
        <Route path="/app/atmogauge/privacy" element={<AtmogaugePrivacy />} />
        <Route path="/app/atmogauge/support" element={<AtmogaugeSupport />} />
        <Route path="/app/scoretable/privacy" element={<ScoretablePrivacy />} />
        <Route path="/app/scoretable/support" element={<ScoretableSupport />} />
        <Route path="/app/tracepane/privacy" element={<TracepanePrivacy />} />
        <Route path="/app/tracepane/support" element={<TracepaneSupport />} />
        <Route path="/app/modutile/privacy" element={<ModutilePrivacy />} />
        <Route path="/app/modutile/support" element={<ModutileSupport />} />
        <Route path="/app/lunediary/privacy" element={<LunediaryPrivacy />} />
        <Route path="/app/lunediary/support" element={<LunediarySupport />} />
        <Route path="/app/evenfare/privacy" element={<EvenfarePrivacy />} />
        <Route path="/app/evenfare/support" element={<EvenfareSupport />} />
        <Route path="/app/todaklog/privacy" element={<TodaklogPrivacy />} />
        <Route path="/app/todaklog/support" element={<TodaklogSupport />} />
        <Route path="/app/jasocount/privacy" element={<JasocountPrivacy />} />
        <Route path="/app/jasocount/support" element={<JasocountSupport />} />
        <Route path="/app/harutimes/privacy" element={<HarutimesPrivacy />} />
        <Route path="/app/harutimes/support" element={<HarutimesSupport />} />
        <Route path="/app/starmap/privacy" element={<StarmapPrivacy />} />
        <Route path="/app/starmap/support" element={<StarmapSupport />} />
        <Route path="/app/resumesheet/privacy" element={<ResumesheetPrivacy />} />
        <Route path="/app/resumesheet/support" element={<ResumesheetSupport />} />
        <Route path="/app/badasseugi/privacy" element={<BadasseugiPrivacy />} />
        <Route path="/app/badasseugi/support" element={<BadasseugiSupport />} />
        <Route path="/app/zipopen/privacy" element={<ZipopenPrivacy />} />
        <Route path="/app/zipopen/support" element={<ZipopenSupport />} />
        <Route path="/app/harukanji/privacy" element={<HarukanjiPrivacy />} />
        <Route path="/app/harukanji/support" element={<HarukanjiSupport />} />
        <Route path="/app/glowup75/privacy" element={<Glowup75Privacy />} />
        <Route path="/app/glowup75/support" element={<Glowup75Support />} />
        <Route path="/app/hairprint/privacy" element={<HairprintPrivacy />} />
        <Route path="/app/hairprint/support" element={<HairprintSupport />} />
        <Route path="/app/chatbook/privacy" element={<ChatbookPrivacy />} />
        <Route path="/app/chatbook/support" element={<ChatbookSupport />} />
        <Route path="/app/odolog/privacy" element={<OdologPrivacy />} />
        <Route path="/app/odolog/support" element={<OdologSupport />} />
        <Route path="/app/swingframe/privacy" element={<SwingframePrivacy />} />
        <Route path="/app/swingframe/support" element={<SwingframeSupport />} />
        <Route path="/app/solifelt/privacy" element={<SolifeltPrivacy />} />
        <Route path="/app/solifelt/support" element={<SolifeltSupport />} />
        <Route path="/app/haruhangul" element={<HaruHangulPage />} />
        <Route path="/app/haruhangul/privacy" element={<HaruhangulPrivacy />} />
        <Route path="/app/haruhangul/support" element={<HaruhangulSupport />} />
        <Route path="/app/pdfpack/privacy" element={<PdfpackPrivacy />} />
        <Route path="/app/pdfpack/support" element={<PdfpackSupport />} />
        <Route path="/app/nuihako/privacy" element={<NuihakoPrivacy />} />
        <Route path="/app/nuihako/support" element={<NuihakoSupport />} />
        <Route path="/app/vidslim/privacy" element={<VidslimPrivacy />} />
        <Route path="/app/vidslim/support" element={<VidslimSupport />} />
        <Route path="/app/rollmeter/privacy" element={<RollmeterPrivacy />} />
        <Route path="/app/rollmeter/support" element={<RollmeterSupport />} />
        <Route path="/app/blurshield/privacy" element={<BlurshieldPrivacy />} />
        <Route path="/app/blurshield/support" element={<BlurshieldSupport />} />
        <Route path="/app/panshelf/privacy" element={<PanshelfPrivacy />} />
        <Route path="/app/panshelf/support" element={<PanshelfSupport />} />
        <Route path="/app/seamlong/privacy" element={<SeamlongPrivacy />} />
        <Route path="/app/seamlong/support" element={<SeamlongSupport />} />
        <Route path="/app/leaflux/privacy" element={<LeafluxPrivacy />} />
        <Route path="/app/leaflux/support" element={<LeafluxSupport />} />
        <Route path="/app/stillfast/privacy" element={<StillfastPrivacy />} />
        <Route path="/app/stillfast/support" element={<StillfastSupport />} />
        <Route path="/app/tallytray/privacy" element={<TallytrayPrivacy />} />
        <Route path="/app/tallytray/support" element={<TallytraySupport />} />
        <Route path="/app/shield" element={<ShieldPage />} />
        <Route path="/app/shield/privacy" element={<ShieldPrivacy />} />
        <Route path="/app/shield/support" element={<ShieldSupport />} />
        <Route path="/app/pawrota/support" element={<ProductGuide slug="pawrota" page="support" />} />
        <Route path="/app/pawrota/privacy" element={<ProductGuide slug="pawrota" page="privacy" />} />
        <Route path="/app/entryloom/support" element={<ProductGuide slug="entryloom" page="support" />} />
        <Route path="/app/entryloom/privacy" element={<ProductGuide slug="entryloom" page="privacy" />} />
        <Route path="/app/cagegrid/support" element={<ProductGuide slug="cagegrid" page="support" />} />
        <Route path="/app/cagegrid/privacy" element={<ProductGuide slug="cagegrid" page="privacy" />} />
        <Route path="/app/lunadial/support" element={<ProductGuide slug="lunadial" page="support" />} />
        <Route path="/app/lunadial/privacy" element={<ProductGuide slug="lunadial" page="privacy" />} />
        <Route path="/app/solguard/support" element={<ProductGuide slug="solguard" page="support" />} />
        <Route path="/app/solguard/privacy" element={<ProductGuide slug="solguard" page="privacy" />} />
        <Route path="/app/cardgrove/privacy" element={<CardGrove privacy />} />
        <Route path="/app/cardgrove/support" element={<CardGrove />} />
        <Route path="/app/spanmark/privacy" element={<SpanmarkPrivacy />} />
        <Route path="/app/spanmark/support" element={<SpanmarkSupport />} />
        <Route path="/tools/app-icon-generator" element={<AppIconGenerator />} />
        <Route path="/tools/qr-code-generator" element={<QrCodeGenerator />} />
        <Route path="/tools/icon-resizer" element={<IconResizer />} />
        <Route path="/tools/feature-graphic-resizer" element={<FeatureGraphicResizer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
