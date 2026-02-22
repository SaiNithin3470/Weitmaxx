import ProductPage from '../components/ProductPage';
import { IconPackage, IconTruck, IconFactory, IconRetail, IconPharma, IconColdStorage } from '../components/AppIcons';

const data = {
    title: 'Floor Scale',
    subtitle: 'Heavy-duty platform floor scales for industrial warehouses, dispatch bays, and packing lines.',
    description:
        'WEITMAXX Floor Scales are robust, flat-deck weighing platforms designed for warehouses, logistics centres, and manufacturing dispatch areas. Available in a wide range of platform sizes and capacities, they handle pallets, drums, machinery parts, and bulk containers with ease. The low-profile deck minimises ramp height while the sealed, stainless-grade construction withstands harsh wash-down environments. These scales can be used standalone or networked into a central inventory management system.',
    features: [
        'Low-profile deck — forklift and pallet truck accessible',
        'Diamond-tread anti-slip platform surface',
        'Stainless steel or mild steel construction available',
        'IP68-rated sealed load cells — hose-down safe',
        'RS-232 / RS-485 / USB / Wi-Fi connectivity options',
        'Battery-powered display option for mobile use',
        'Checkweighing mode with over/under alarm',
        'Capacities from 300 kg to 10 tonnes',
    ],
    specs: [
        { param: 'Capacity Range', value: '300 kg – 10,000 kg' },
        { param: 'Readability', value: '100 g – 1 kg' },
        { param: 'Platform Sizes', value: '0.6×0.6 m to 2×3 m (custom)' },
        { param: 'Platform Height', value: '80 mm – 120 mm' },
        { param: 'Accuracy Class', value: 'OIML Class III' },
        { param: 'IP Rating', value: 'IP68' },
        { param: 'Display', value: 'LCD / LED with tare, print, ID' },
        { param: 'Operating Temperature', value: '-10 °C to +50 °C' },
    ],
    applications: [
        { icon: <IconPackage />, label: 'Warehousing & Dispatch' },
        { icon: <IconTruck />, label: 'Logistics Centres' },
        { icon: <IconFactory />, label: 'Manufacturing Lines' },
        { icon: <IconRetail />, label: 'Retail & Packaging' },
        { icon: <IconPharma />, label: 'Pharmaceutical Packing' },
        { icon: <IconColdStorage />, label: 'Cold Storage Facilities' },
    ],
};

export default function FloorScale() {
    return <ProductPage {...data} category="Industrial Works" categoryHref="/industrial-works" />;
}
