import ProductPage from '../components/ProductPage';
import { IconFactory, IconWarehouse, IconFlask, IconPharma, IconGear } from '../components/AppIcons';

const data = {
    title: 'Surface Mount Weighbridge',
    subtitle: 'Bolted directly to any flat concrete surface with zero excavation.',
    description:
        'Surface mount weighbridges are designed for direct installation onto an existing concrete or hard-standing surface. Anchor bolts secure the structure, removing any need for a pit or deep foundation. This makes them the fastest and most cost-effective solution when a suitable slab already exists. The platform maintains full weighing accuracy thanks to precision digital load cells and reinforced steel construction.',
    features: [
        'Bolt-down installation on existing concrete slabs',
        'Zero excavation — does not disturb existing infrastructure',
        'Lowest total installation cost of all bridge types',
        'Ideal for indoor use in factories and warehouses',
        'Can be removed and reinstalled at a new location',
        'IP67-rated digital load cells for harsh environments',
        'Available with embedded or end-mounted junction boxes',
        'Supports Modbus / RS-232 / RS-485 connectivity',
    ],
    specs: [
        { param: 'Capacity Range', value: '10 – 80 tonnes' },
        { param: 'Platform Length', value: '6 m – 15 m' },
        { param: 'Platform Width', value: '2.5 m – 4 m' },
        { param: 'Accuracy Class', value: 'OIML Class III / NTEP' },
        { param: 'Load Cells', value: '4–6 stainless-steel cells' },
        { param: 'Base Slab Requirement', value: 'Min. 250 mm reinforced concrete' },
        { param: 'Deck Height (above slab)', value: '50 mm – 150 mm' },
        { param: 'Operating Temperature', value: '-20 °C to +65 °C' },
    ],
    applications: [
        { icon: <IconFactory />, label: 'Factory Floors' },
        { icon: <IconWarehouse />, label: 'Warehouses' },
        { icon: <IconFlask />, label: 'Laboratories' },
        { icon: <IconPharma />, label: 'Pharma Plants' },
        { icon: <IconFlask />, label: 'Beverage Plants' },
        { icon: <IconGear />, label: 'Metal Processing' },
    ],
};

export default function SurfaceMountWeighbridge() {
    return <ProductPage {...data} />;
}
