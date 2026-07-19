import { Card } from "@/components/ui/Card";
import { featuresData } from "../features-data";

export function FeaturesSection() {
    return (
        <article className="w-screen py-20 px-5" id="features">
            <h1 className="text-gray-900 text-center text-3xl md:text-4xl font-bold mb-10">Fitur-Fitur Unggulan</h1>
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {featuresData.map((feature) => (
                    <Card {...feature} key={feature.title} />
                ))}
            </div>
        </article>
    )
}