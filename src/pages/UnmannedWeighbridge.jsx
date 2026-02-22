import ProductPage from '../components/ProductPage';
import { IconConstruction, IconMining, IconWheat, IconRecycle, IconShip, IconOilDrum } from '../components/AppIcons';

const data = {
    title: 'Unmanned Weighbridge',
    subtitle: 'Fully automated, self-service weighing with zero operator presence required.',
    description:
        'Our unmanned weighbridges integrate hardware and software into a fully automated, 24/7 weighing station. Drivers interact with a kiosk terminal, number-plate recognition cameras capture the vehicle, and the system automatically records, prints, and transmits weight tickets. This eliminates staffing costs, removes human error, and enables round-the-clock operations without supervision.',
    features: [
        'ANPR (Automatic Number Plate Recognition) as standard',
        'Self-service kiosk with touchscreen and intercom',
        'Automated weight ticket printing and digital dispatch',
        'Traffic light and barrier arm control system',
        'Real-time cloud data sync and reporting dashboard',
        'CCTV integration and audit trail for every transaction',
        'Multi-language kiosk interface',
        'Backup UPS power for uninterrupted operation',
    ],
    specs: [
        { param: 'Capacity Range', value: '40 – 200 tonnes' },
        { param: 'Transaction Speed', value: '< 90 seconds per vehicle' },
        { param: 'ANPR Accuracy', value: '> 99.5 % read rate' },
        { param: 'Ticket Printer', value: 'Thermal, 80 mm roll' },
        { param: 'Connectivity', value: '4G / Wi-Fi / Ethernet' },
        { param: 'Power Backup', value: 'UPS — min. 4-hour runtime' },
        { param: 'Camera Resolution', value: '4 MP IP cameras' },
        { param: 'Operating Temperature', value: '-10 °C to +55 °C' },
    ],
    applications: [
        { icon: <IconConstruction />, label: 'Construction Quarries' },
        { icon: <IconMining />, label: 'Mining Operations' },
        { icon: <IconWheat />, label: 'Grain Terminals' },
        { icon: <IconRecycle />, label: 'Recycling Facilities' },
        { icon: <IconShip />, label: 'Port Yards' },
        { icon: <IconOilDrum />, label: '24/7 Fuel Depots' },
    ],
};

export default function UnmannedWeighbridge() {
    return <ProductPage {...data} />;
}
