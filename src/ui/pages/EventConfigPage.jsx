import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EventFormCard from "../components/EventFormCard";
import BabyCorners from "../components/BabyCorners";
import PageTitle from "../components/PageTitle";
import { loadEventConfig, saveEventConfig, clearEventConfig } from "../../services/storageService";
import { validateEventConfig } from "../../services/validationService";

export default function EventConfigPage() {
    const navigate = useNavigate();
    const [babyName, setBabyName] = useState("");
    const [selectedSex, setSelectedSex] = useState("");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        loadEventConfig();
        setBabyName("");
        setSelectedSex("");
    }, []);

    const handleReveal = (e) => {
        e.preventDefault();

        const validation = validateEventConfig({ babyName, selectedSex });

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        setErrors({});
        saveEventConfig({
            babyNameFinal: babyName.trim(),
            selectedSexFinal: selectedSex,
        });
        navigate("/caja");
    };

    const handleClear = () => {
        clearEventConfig();
        setBabyName("");
        setSelectedSex("");
        setErrors({});
    };

    return (
        <div className="reveal-page">
            <BabyCorners />
            
            <div className="container py-5">
                <PageTitle className="reveal-title">
                    Revelación de Sexo
                </PageTitle>

                <div className="row justify-content-center">
                    <div className="col-12 col-md-8 col-lg-6">
                        <EventFormCard
                            babyName={babyName}
                            selectedSex={selectedSex}
                            errors={errors}
                            onBabyNameChange={setBabyName}
                            onSexChange={setSelectedSex}
                            onSubmit={handleReveal}
                            onClear={handleClear}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
