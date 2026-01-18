import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import BrowserWarningModal from "../components/BrowserWarningModal.jsx";
import { auth } from "../firebase";
import { usePopup } from "../context/usePopup.jsx";
import { useEntitlements } from "../context/useEntitlements.jsx";

const Delegate = () => {
    /*
    const navigate = useNavigate();
    const popup = usePopup();
    const { loading: entitlementsLoading, canAccessDelegate } = useEntitlements();

    const BASE_API_URL = "https://api.technika.co";
    const [checkingAccess, setCheckingAccess] = useState(true);
    const [groupStatus, setGroupStatus] = useState({ isOwner: false, isMember: false });
    const [selfStatus, setSelfStatus] = useState({ registered: false });
    const [hasRegisteredEvents, setHasRegisteredEvents] = useState(false);

    const inGroup = useMemo(() => Boolean(groupStatus.isOwner || groupStatus.isMember), [groupStatus]);
    const inSelf = useMemo(() => Boolean(selfStatus.registered), [selfStatus]);

    useEffect(() => {
        if (entitlementsLoading) return;
        if (canAccessDelegate) return;
        popup.info("BIT Mesra email detected. Delegate pages are locked for BIT students.");
        navigate("/", { replace: true });
    }, [canAccessDelegate, entitlementsLoading, navigate, popup]);

    useEffect(() => {
        const unsub = auth.onAuthStateChanged(async (user) => {
            setCheckingAccess(true);
            try {
                if (!user) {
                    setGroupStatus({ isOwner: false, isMember: false });
                    setSelfStatus({ registered: false });
                    return;
                }

                const token = await user.getIdToken();
                const headers = { Authorization: `Bearer ${token}` };

                // Group status: 404 means not in any room
                try {
                    const resp = await fetch(`${BASE_API_URL}/delegate/status/user`, { headers });
                    if (resp.status === 404) {
                        setGroupStatus({ isOwner: false, isMember: false });
                    } else if (resp.ok) {
                        const data = await resp.json().catch(() => ({}));
                        setGroupStatus({
                            isOwner: Boolean(data?.isOwner),
                            isMember: Boolean(data?.isMember),
                        });
                    } else {
                        setGroupStatus({ isOwner: false, isMember: false });
                    }
                } catch {
                    setGroupStatus({ isOwner: false, isMember: false });
                }

                // Check for registered events to discount price
                try {
                    const eventResp = await fetch(`${BASE_API_URL}/event/registered`, { headers });
                    if (eventResp.ok) {
                        const eventData = await eventResp.json();
                        let hasAny = false;
                        if (eventData?.events && typeof eventData.events === "object" && !Array.isArray(eventData.events)) {
                            hasAny = Object.values(eventData.events).some((val) => {
                                const status = (typeof val === "string" ? val : val?.status || val?.paymentStatus || "").toLowerCase();
                                return ["confirmed", "success", "paid", "registered"].includes(status);
                            });
                        } else if (Array.isArray(eventData)) {
                            hasAny = eventData.some((val) => {
                                const status = (typeof val === "string" ? val : val?.status || val?.paymentStatus || "").toLowerCase();
                                return ["confirmed", "success", "paid", "registered"].includes(status);
                            });
                        }
                        setHasRegisteredEvents(hasAny);
                    }
                } catch {
                    // ignore
                }

                // Self status: if backend returns a status that indicates pending/paid/etc, treat as registered
                try {
                    const resp = await fetch(`${BASE_API_URL}/delegate/status/user`, { headers });
                    if (resp.ok) {
                        const data = await resp.json().catch(() => ({}));
                        const status = String(data?.status || "").toLowerCase();
                        const registered = ["success", "paid", "confirmed", "pending", "pending_payment"].includes(status);
                        setSelfStatus({ registered });
                    } else {
                        setSelfStatus({ registered: false });
                    }
                } catch {
                    setSelfStatus({ registered: false });
                }
            } finally {
                setCheckingAccess(false);
            }
        });

        return () => unsub();
    }, []);
    const highlights = [
        {
            title: "Pronight Access + Free Events",
            description: "Get Pronight access and full entry to all events — completely free with the Delegate Pass.",
            featured: true,
        },
        {
            title: "Immersive Audience Access",
            description: "Priority seating and front-row viewership across every Technika flagship showcase.",
        },
        {
            title: "Seamless Transit",
            description: "Delegate Pass-only bus transportation on designated BIT Patna routes throughout the fest.",
        },
        {
            title: "Stay On Campus",
            description: "Eligibility for in-campus accommodation with curated delegate pass hosting support.",
        },
        {
            title: "After-Hours Entry",
            description: "Complimentary access to every official after-party and late-night Technika experience.",
        },
        {
            title: "Complimentary Parking",
            description: "Reserved parking privileges for personal vehicles across Technika venues.",
        },
    ];
    */

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#15000d] to-black px-6 pb-24 pt-32 text-white">

            {/* Background Decorative Elements */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-8 left-16 h-72 w-72 rounded-full bg-[#ff0045]/12 blur-[140px]" />
                <div className="absolute bottom-14 right-20 h-72 w-72 rounded-full bg-[#3200ff]/12 blur-[150px]" />
                <div className="absolute top-[18%] right-[12%] text-8xl font-black opacity-[0.06] select-none">✦</div>
                <div className="absolute bottom-[18%] left-[15%] text-7xl font-black opacity-[0.05] select-none">*</div>
            </div>

            <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[30px] border border-white/12 bg-black/55 p-12 text-center shadow-[0_45px_140px_rgba(255,0,48,0.25)] backdrop-blur-xl">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,0,48,0.2),_transparent_65%)]" />

                <h1 className="text-4xl font-semibold uppercase tracking-[0.2em] text-white drop-shadow-[0_0_18px_rgba(255,0,48,0.55)] md:text-5xl">
                    Registration Over
                </h1>
                <p className="mt-4 text-base font-medium uppercase tracking-[0.3em] text-white/60">
                    Delegate pass registrations are now closed.
                </p>
                <p className="mt-2 text-sm text-white/40">
                    See you at Technika!
                    <br />
                    No more on-site registrations will be accepted.
                </p>
            </div>
        </div>
    );
};

export default Delegate;
