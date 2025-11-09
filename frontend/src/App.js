import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { SNRChatBot } from "@/components/chatbot/SNRChatBot";
import { ScrollToTop } from "@/components/ScrollToTop";
import HomePage from "@/pages/HomePage";
import AboutPage from "@/pages/AboutPage";
import ServicesPage from "@/pages/ServicesPage";
import ContactPage from "@/pages/ContactPage";
import BuildYoursPage from "@/pages/BuildYoursPage";
import AutomateTasksPage from "@/pages/AutomateTasksPage";
import PaymentPage from "@/pages/PaymentPage";
import LegalPage from "@/pages/LegalPage";
import PrivacyPolicyPage from "@/pages/PrivacyPolicyPage";
import TermsConditionsPage from "@/pages/TermsConditionsPage";
import RefundPolicyPage from "@/pages/RefundPolicyPage";
import "@/App.css";

function App() {
    return ( <
        div className = "App" >
        <
        BrowserRouter >
        <
        ScrollToTop / >
        <
        Routes >
        <
        Route path = "/"
        element = { < HomePage / > }
        /> <
        Route path = "/about"
        element = { < AboutPage / > }
        /> <
        Route path = "/services"
        element = { < ServicesPage / > }
        /> <
        Route path = "/services/automate-tasks"
        element = { < AutomateTasksPage / > }
        /> <
        Route path = "/build-yours"
        element = { < BuildYoursPage / > }
        /> <
        Route path = "/contact"
        element = { < ContactPage / > }
        /> <
        Route path = "/payment"
        element = { < PaymentPage / > }
        /> <
        Route path = "/legal"
        element = { < LegalPage / > }
        /> <
        Route path = "/privacy-policy"
        element = { < PrivacyPolicyPage / > }
        /> <
        Route path = "/terms-conditions"
        element = { < TermsConditionsPage / > }
        /> <
        Route path = "/refund-policy"
        element = { < RefundPolicyPage / > }
        /> <
        /Routes> <
        SNRChatBot / >
        <
        /BrowserRouter> <
        Toaster position = "top-right" / >
        <
        /div>
    );
}

export default App;