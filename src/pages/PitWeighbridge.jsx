import ProductPage from '../components/ProductPage';
import { IconFactory, IconMining, IconWheat, IconTruck, IconRecycle, IconConstruction } from '../components/AppIcons';

const data = {
    title: 'Pit Weighbridges',
    subtitle: 'Below-ground installation for seamless, level-surface weighing operations.',
    description:
        'Pit weighbridges are installed below ground level so the weighing platform sits flush with the surrounding surface. This design eliminates the need for approach ramps, making it ideal for confined spaces, busy yards, and sites where a level driveway is essential. Our pit weighbridges are engineered for long-term durability, high-volume throughput, and minimal maintenance.',
    features: [
        'Flush-to-ground installation — no approach ramps required',
        'Ideal for sites with restricted space or height limitations',
        'Reduced vehicle approach angle for safer, faster weighing',
        'Heavy-duty steel or reinforced concrete deck options',
        'Fully sealed pit structure with drainage system',
        'Compatible with single or multiple load cell configurations',
        'Available in capacities from 30 to 200 tonnes',
        'Remote display & automated ticketing system ready',
    ],
    specs: [
        { param: 'Capacity Range', value: '30 – 200 tonnes' },
        { param: 'Platform Length', value: '9 m – 24 m (custom)' },
        { param: 'Platform Width', value: '3 m – 4.5 m' },
        { param: 'Accuracy Class', value: 'OIML Class III / IV' },
        { param: 'Load Cells', value: 'Digital or analog, 4–12 cells' },
        { param: 'Deck Material', value: 'Structural steel / RCC' },
        { param: 'Foundation Depth', value: '1.2 m – 2 m (site-dependent)' },
        { param: 'Operating Temperature', value: '-10 °C to +60 °C' },
    ],
    applications: [
        { icon: <IconFactory />, label: 'Manufacturing Plants' },
        { icon: <IconMining />, label: 'Mining Sites' },
        { icon: <IconWheat />, label: 'Agricultural Depots' },
        { icon: <IconTruck />, label: 'Logistics Hubs' },
        { icon: <IconRecycle />, label: 'Waste Management' },
        { icon: <IconConstruction />, label: 'Construction Yards' },
    ],
};

export default function PitWeighbridge() {
    return <ProductPage {...data} />;
}
