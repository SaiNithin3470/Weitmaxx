import ProductPage from '../components/ProductPage';
import { IconWheat, IconFlask, IconAggregate, IconGear, IconPharma, IconOilDrum } from '../components/AppIcons';

const data = {
    title: 'Hopper Scale',
    subtitle: 'Suspended hopper weighing systems for bulk solids, liquids, and granular materials in process industries.',
    description:
        'WEITMAXX Hopper Scales provide continuous and batch weighing of bulk materials in storage bins, silos, and process hoppers. Mounted on compression or tension load cells with isolators, these systems offer high accuracy regardless of material density variations or vibration. Ideal for loss-in-weight feeding, inventory monitoring, and automated dosing, our hopper scales are engineered for 24/7 industrial operation with minimal maintenance requirements.',
    features: [
        'Compression and tension load cell mounting options',
        'Anti-vibration isolators for stable, accurate readings',
        'Loss-in-weight and gain-in-weight modes',
        'Continuous inventory monitoring with level alarm',
        'ATEX-certified options for hazardous environments',
        'Self-cleaning load cell assemblies',
        'Process controller integration (4–20 mA, Modbus, Profibus)',
        'Capacities from 50 kg to 500 tonnes',
    ],
    specs: [
        { param: 'Capacity Range', value: '50 kg – 500 tonnes' },
        { param: 'Accuracy', value: '±0.05% – ±0.2% of full scale' },
        { param: 'Load Cell Type', value: 'Compression / Tension / Shear Beam' },
        { param: 'Output Signal', value: '4–20 mA / 0–10 V / RS-485' },
        { param: 'IP Rating', value: 'IP65 standard, IP68 optional' },
        { param: 'Material Contact', value: 'Carbon steel / SS304 / SS316' },
        { param: 'Operating Temperature', value: '-20 °C to +80 °C' },
        { param: 'Power Supply', value: '24V DC / 230V AC' },
    ],
    applications: [
        { icon: <IconWheat />, label: 'Grain & Food Processing' },
        { icon: <IconFlask />, label: 'Chemical Batching' },
        { icon: <IconAggregate />, label: 'Aggregate Storage' },
        { icon: <IconGear />, label: 'Plastics & Rubber' },
        { icon: <IconPharma />, label: 'Pharmaceutical' },
        { icon: <IconOilDrum />, label: 'Oil & Petrochemical' },
    ],
};

export default function HopperScale() {
    return <ProductPage {...data} category="Industrial Works" categoryHref="/industrial-works" />;
}
