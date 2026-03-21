"use client";

import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { X, ZoomIn, ZoomOut, Maximize2, CheckCircle2 } from "lucide-react";
import TemplateRenderer from "./TemplateRenderer";
import { ResumeContent } from "@/types";
import { Button } from "@/components/ui/Button";

interface TemplatePreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    templateId: string;
    data: ResumeContent;
    templateName: string;
    onSelect: (id: string) => void;
}

export default function TemplatePreviewModal({
    isOpen,
    onClose,
    templateId,
    data,
    templateName,
    onSelect,
}: TemplatePreviewModalProps) {
    const [zoom, setZoom] = useState(0.85);

    const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 1.5));
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.4));

    return (
        <Transition.Root show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md transition-opacity" />
                </Transition.Child>

                <div className="fixed inset-0 z-10 overflow-hidden">
                    <div className="flex min-h-full items-center justify-center p-0 md:p-8 text-center sm:p-0">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                            enterTo="opacity-100 translate-y-0 sm:scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                        >
                            <Dialog.Panel className="relative transform overflow-hidden rounded-[2.5rem] bg-slate-50 text-left shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-all w-full max-w-7xl h-[90vh] flex flex-col border border-white/10">
                                {/* Header */}
                                <div className="px-10 py-6 border-b border-slate-200 flex items-center justify-between bg-white shrink-0">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white">
                                            <Maximize2 size={24} />
                                        </div>
                                        <div>
                                            <Dialog.Title as="h3" className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                                                {templateName}
                                            </Dialog.Title>
                                            <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-widest flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                                Live High-Fidelity Preview
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-full border border-slate-200 mr-4">
                                            <button
                                                onClick={handleZoomOut}
                                                className="p-2 hover:bg-white rounded-full transition-all text-slate-600 hover:text-blue-600 shadow-sm disabled:opacity-50"
                                                disabled={zoom <= 0.4}
                                            >
                                                <ZoomOut size={18} />
                                            </button>
                                            <span className="text-[11px] font-black text-slate-900 w-12 text-center">
                                                {Math.round(zoom * 100)}%
                                            </span>
                                            <button
                                                onClick={handleZoomIn}
                                                className="p-2 hover:bg-white rounded-full transition-all text-slate-600 hover:text-blue-600 shadow-sm disabled:opacity-50"
                                                disabled={zoom >= 1.5}
                                            >
                                                <ZoomIn size={18} />
                                            </button>
                                        </div>
                                        <Button
                                            onClick={() => onSelect(templateId)}
                                            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-10 py-6 font-black uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-blue-500/20"
                                        >
                                            <CheckCircle2 size={18} />
                                            Apply Design
                                        </Button>
                                        <button
                                            onClick={onClose}
                                            className="p-3 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-2xl transition-all border border-transparent hover:border-slate-200"
                                        >
                                            <X size={24} />
                                        </button>
                                    </div>
                                </div>

                                {/* Preview Body */}
                                <div className="flex-1 bg-slate-100 flex items-start justify-center overflow-auto p-12 custom-scrollbar">
                                    <div
                                        className="bg-white shadow-[0_20px_80px_rgba(0,0,0,0.15)] origin-top transition-transform duration-300 ease-out"
                                        style={{
                                            transform: `scale(${zoom})`,
                                            width: "850px",
                                            minHeight: "1100px"
                                        }}
                                    >
                                        <TemplateRenderer templateId={templateId} data={data} />
                                    </div>
                                </div>

                                {/* Bottom Info (Mobile Only Zoom) */}
                                <div className="md:hidden px-6 py-4 bg-white border-t border-slate-100 flex justify-center">
                                    <div className="flex items-center gap-6 bg-slate-50 px-6 py-2 rounded-full border border-slate-200">
                                        <button onClick={handleZoomOut} className="p-1"><ZoomOut size={20} /></button>
                                        <span className="text-sm font-bold">{Math.round(zoom * 100)}%</span>
                                        <button onClick={handleZoomIn} className="p-1"><ZoomIn size={20} /></button>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition.Root>
    );
}
