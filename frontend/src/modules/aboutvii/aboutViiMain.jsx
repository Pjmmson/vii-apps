import BaseLayout from "../../layouts/BaseLayout";
import { HEADER_MENUS } from "../../config/constants/headerMenu";
import { FOOTER_MENUS } from "../../config/constants/footerMenu";
import viilogo from "../../assets/viilogo.jpeg";
import { useMemo } from "react";
const AboutViiMain = () => {
    const aboutBodyInfo = useMemo(() => [
    {
        id: 1,
        title: "intelligent-waste-tracker-and-manager",
        context: "Details about waste intelligence..."
    },
    {
        id: 2,
        title: "health-intelligence",
        context: "Details about health intelligence..."
    },
    {
        id: 3,
        title: "environment-intelligence",
        context: "Details about environment intelligence..."
    },
    ], []);

    return (
        <BaseLayout headerMenu={HEADER_MENUS} footers={FOOTER_MENUS} viilogo={viilogo} children={aboutBodyInfo}/>
    );
};
export default AboutViiMain;