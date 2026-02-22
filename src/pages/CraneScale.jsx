import ProductPage from '../components/ProductPage';
import { IconSteel, IconShip, IconRecycle, IconConstruction, IconMining, IconGear } from '../components/AppIcons';

const data = {
    title: 'Crane Scale',
    subtitle: 'High-capacity wireless suspended crane scales for overhead weighing in steel, foundry, and port applications.',
    description:
        'WEITMAXX Crane Scales are heavy-duty suspended weighing instruments built for overhead crane, hoist, and monorail applications. Using precision shackle-mounted load cells with wireless RF transmission, they display accurate weight readings on a remote display or on-board LED without any cabling to the crane beam. Rated for continuous industrial use in demanding environments including forging shops, steel rolling mills, ship-to-shore cranes, and scrap yards, our crane scales are built to last.',
    features: [
        'Wireless RF display transmission (up to 100 m range)',
        'Rotating hook with 360° display visibility',
        'ATEX and overload-rated safety shackles',
        'Peak hold and auto-zero function',
        'Rechargeable Li-ion battery, 80+ hours operation',
        'Bluetooth data logging to PC / tablet',
        'Stainless steel housin — salt spray and dust resistant',
        'Capacities from 1 tonne to 300 tonnes',
    ],
    specs: [
        { param: 'Capacity Range', value: '1 – 300 tonnes' },
        { param: 'Accuracy', value: '±0.1% of full scale' },
        { param: 'Display', value: 'On-board LED + wireless remote' },
        { param: 'Wireless Range', value: 'Up to 100 m (RF)' },
        { param: 'Battery Life', value: '80+ hours continuous' },
        { param: 'IP Rating', value: 'IP66' },
        { param: 'Hook Material', value: 'Alloy steel, grade 80+' },
        { param: 'Operating Temperature', value: '-20 °C to +70 °C' },
    ],
    applications: [
        { icon: <IconSteel />, label: 'Steel Mills & Foundries' },
        { icon: <IconShip />, label: 'Ports & Ship Cranes' },
        { icon: <IconRecycle />, label: 'Scrap & Recycling Yards' },
        { icon: <IconConstruction />, label: 'Construction & Erection' },
        { icon: <IconMining />, label: 'Mining Hoists' },
        { icon: <IconGear />, label: 'Heavy Engineering Works' },
    ],
};

export default function CraneScale() {
    return <ProductPage {...data} category="Industrial Works" categoryHref="/industrial-works" />;
}
