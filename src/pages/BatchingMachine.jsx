import ProductPage from '../components/ProductPage';
import { IconConstruction, IconBrick, IconAggregate, IconFlask, IconWheat } from '../components/AppIcons';

const data = {
    title: 'Batching Machine',
    subtitle: 'Automated gravimetric batching for precise, repeatable mix proportions in concrete and aggregate operations.',
    description:
        'WEITMAXX Batching Machines are engineered for high-throughput, precision-controlled material dosing in concrete plants, ready-mix operations, and aggregate processing facilities. Each system integrates load cell weighing, automated hopper control, and PLC-driven sequencing to deliver consistent batch quality with minimal operator input. Built for continuous industrial duty, our batching systems reduce material waste, improve production speed, and meet statutory accuracy requirements.',
    features: [
        'Fully automated PLC-controlled batching sequence',
        'Multi-ingredient batching: cement, aggregates, water, admixtures',
        'Digital load cell weighing with ±0.1% accuracy',
        'Real-time batch reporting and production logging',
        'Touchscreen HMI with recipe management (up to 200 recipes)',
        'Automatic tare and zero compensation',
        'Overload protection and alarm system',
        'Compatible with Ready-Mix, precast, and dry-mix operations',
    ],
    specs: [
        { param: 'Batching Capacity', value: '0.5 – 3 m³ per batch' },
        { param: 'Weighing Accuracy', value: '±0.1% of full scale' },
        { param: 'Cycle Time', value: '60 – 120 seconds per batch' },
        { param: 'Hopper Capacity', value: '500 kg – 5,000 kg per bin' },
        { param: 'Control System', value: 'PLC + Touchscreen HMI' },
        { param: 'Power Supply', value: '415V, 3-phase, 50 Hz' },
        { param: 'Accuracy Class', value: 'OIML Class III' },
        { param: 'Operating Temperature', value: '0 °C to +55 °C' },
    ],
    applications: [
        { icon: <IconConstruction />, label: 'Ready-Mix Concrete' },
        { icon: <IconBrick />, label: 'Precast Manufacturing' },
        { icon: <IconAggregate />, label: 'Aggregate Processing' },
        { icon: <IconFlask />, label: 'Chemical Plants' },
        { icon: <IconWheat />, label: 'Fertilizer Blending' },
        { icon: <IconFlask />, label: 'Dry-Mix Production' },
    ],
};

export default function BatchingMachine() {
    return <ProductPage {...data} category="Industrial Works" categoryHref="/industrial-works" />;
}
