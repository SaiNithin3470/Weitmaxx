import ProductPage from '../components/ProductPage';
import { IconMining, IconSteel, IconShip, IconFactory, IconOilDrum, IconWheat } from '../components/AppIcons';

const data = {
    title: 'Rail Scale',
    subtitle: 'In-motion and static rail weighing systems for accurate compliance and inventory control on rail freight.',
    description:
        'WEITMAXX Rail Scales are precision weigh-in-motion and static weighing systems installed directly into rail track infrastructure. Designed for ports, mining yards, steel plants, cement factories, and bulk material depots, our rail scales deliver legally traceable axle, bogie, and gross weight measurements without interrupting train movement. The systems are certified to international standards and integrate seamlessly with existing SCADA and ERP platforms.',
    features: [
        'In-motion weighing at speeds up to 15 km/h',
        'Static and dynamic modes supported',
        'Axle, bogie, and gross weight measurement',
        'Flush-mount rail installation — no trackwork modification required',
        'OIML and Railways Board certified accuracy',
        'Automatic train detection and wagon separation',
        'Tamper-proof sealed sensor housing (IP67)',
        'Integration with ERP, SAP, and weighment software',
    ],
    specs: [
        { param: 'Capacity per Axle', value: 'Up to 40 tonnes' },
        { param: 'Weighing Mode', value: 'Static / In-Motion (WIM)' },
        { param: 'Speed (WIM)', value: '2 – 15 km/h' },
        { param: 'Accuracy (Static)', value: 'OIML Class III (±0.05%)' },
        { param: 'Accuracy (Dynamic)', value: '±0.5% of gross weight' },
        { param: 'Rail Gauge', value: '1000 mm / 1676 mm (standard broad)' },
        { param: 'Platform Length', value: '2 m – 6 m per section' },
        { param: 'Operating Temperature', value: '-20 °C to +70 °C' },
    ],
    applications: [
        { icon: <IconMining />, label: 'Mining & Quarrying' },
        { icon: <IconSteel />, label: 'Steel Plants' },
        { icon: <IconShip />, label: 'Port & Shipyards' },
        { icon: <IconFactory />, label: 'Cement Factories' },
        { icon: <IconOilDrum />, label: 'Petroleum Depots' },
        { icon: <IconWheat />, label: 'Grain Elevators' },
    ],
};

export default function RailScale() {
    return <ProductPage {...data} category="Industrial Works" categoryHref="/industrial-works" />;
}
