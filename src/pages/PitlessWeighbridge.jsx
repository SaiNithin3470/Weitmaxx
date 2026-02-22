import ProductPage from '../components/ProductPage';
import { IconOilDrum, IconWheat, IconTruck, IconConstruction, IconBrick, IconSteel } from '../components/AppIcons';

const data = {
    title: 'Pitless Weighbridges',
    subtitle: 'Above-ground platform solution with easy installation and minimal civil work.',
    description:
        'Pitless weighbridges are installed at ground level on a concrete foundation with approach ramps on either end. They require no excavation, dramatically reducing installation time and civil costs. Perfectly suited for sites where digging is impractical, and ideal for temporary or relocatable setups. Our pitless range offers the same accuracy and capacity as pit-type bridges at a lower installation cost.',
    features: [
        'No pit excavation — minimal civil engineering required',
        'Faster installation and commissioning',
        'Portable and relocatable between sites',
        'Approach ramps included for smooth vehicle access',
        'Modular design for easy transport and assembly',
        'Low maintenance due to above-ground visibility',
        'Corrosion-resistant surface treatment as standard',
        'Suitable for soft or unstable ground conditions',
    ],
    specs: [
        { param: 'Capacity Range', value: '20 – 120 tonnes' },
        { param: 'Platform Length', value: '9 m – 18 m' },
        { param: 'Platform Width', value: '3 m – 4.5 m' },
        { param: 'Accuracy Class', value: 'OIML Class III' },
        { param: 'Load Cells', value: '4–8 digital load cells' },
        { param: 'Deck Material', value: 'Checkered steel plate' },
        { param: 'Ramp Height', value: '300 mm – 500 mm' },
        { param: 'Operating Temperature', value: '-10 °C to +55 °C' },
    ],
    applications: [
        { icon: <IconOilDrum />, label: 'Petroleum Depots' },
        { icon: <IconWheat />, label: 'Grain & Feed Mills' },
        { icon: <IconTruck />, label: 'Transport Yards' },
        { icon: <IconConstruction />, label: 'Temporary Sites' },
        { icon: <IconBrick />, label: 'Brick & Tile Works' },
        { icon: <IconSteel />, label: 'Steel Fabricators' },
    ],
};

export default function PitlessWeighbridge() {
    return <ProductPage {...data} />;
}
