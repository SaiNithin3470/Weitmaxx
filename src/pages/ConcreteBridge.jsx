import ProductPage from '../components/ProductPage';
import { IconAggregate, IconShip, IconConstruction, IconSteel, IconFlask, IconGear } from '../components/AppIcons';

const data = {
    title: 'Concrete Bridge',
    subtitle: 'Maximum durability with a fully reinforced concrete deck for the harshest environments.',
    description:
        'Concrete deck weighbridges replace the conventional steel checker-plate surface with a fully reinforced concrete platform. The result is a surface that withstands extreme axle loads, corrosive chemicals, and severe climatic conditions far beyond the capability of steel decks. Preferred by quarries, ports, cement plants, and any site where the deck endures regular abuse from overloaded or sharp-edged loads.',
    features: [
        'Reinforced concrete deck — far higher surface durability than steel',
        'Resistant to chemical spillage, corrosion, and abrasion',
        'Low maintenance — no repainting or anti-rust treatments needed',
        'Higher load distribution capacity for overloaded axles',
        'Excellent performance in tropical, coastal, and cold climates',
        'Embedded steel load-cell beams for precise weighing',
        'Available in pit and pitless configurations',
        'Longer service life — 30+ years with normal maintenance',
    ],
    specs: [
        { param: 'Capacity Range', value: '60 – 300 tonnes' },
        { param: 'Platform Length', value: '12 m – 24 m' },
        { param: 'Platform Width', value: '3.5 m – 5 m' },
        { param: 'Deck Thickness', value: '200 mm – 350 mm RCC' },
        { param: 'Accuracy Class', value: 'OIML Class III' },
        { param: 'Load Cells', value: '6–12 compression-type cells' },
        { param: 'Surface Finish', value: 'Brushed / Exposed aggregate' },
        { param: 'Operating Temperature', value: '-15 °C to +70 °C' },
    ],
    applications: [
        { icon: <IconAggregate />, label: 'Quarries & Mines' },
        { icon: <IconShip />, label: 'Ports & Terminals' },
        { icon: <IconConstruction />, label: 'Cement Plants' },
        { icon: <IconSteel />, label: 'Steel Mills' },
        { icon: <IconFlask />, label: 'Chemical Plants' },
        { icon: <IconGear />, label: 'Power Stations' },
    ],
};

export default function ConcreteBridge() {
    return <ProductPage {...data} />;
}
