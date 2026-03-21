"use client";

import { ResumeContent } from "@/types";
import { useResumeContext } from "../builder/ResumeContext";
import TemplateRenderer from "../templates/TemplateRenderer";

export default function ResumePreview({ data: propData }: { data?: ResumeContent }) {
    const context = useResumeContext();
    const data = propData || context.data;

    if (!data) return null;

    return (
        <div className="w-full h-full">
            <TemplateRenderer
                templateId={data.templateId || "modern-basic"}
                data={data}
            />
        </div>
    );
}
