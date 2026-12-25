"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, X } from "lucide-react";
import { DATA } from "@/data/resume";

export function ScheduleCall({
  compact = false,
  iconOnly = false,
}: {
  compact?: boolean;
  iconOnly?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open || !dialog.current) return;
    const element = dialog.current;
    const triggerElement = trigger.current;
    const overflow = document.body.style.overflow;
    const padding = document.body.style.paddingRight;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    if (gap) document.body.style.paddingRight = `${gap}px`;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = padding;
      triggerElement?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={
          iconOnly
            ? "dock-link schedule-dock-button"
            : compact
              ? "schedule-header-button"
              : "button-primary"
        }
        aria-label={iconOnly ? "Schedule a call" : undefined}
        title={iconOnly ? "Schedule a call" : undefined}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <CalendarDays size={compact ? 18 : 20} aria-hidden="true" />
        {!iconOnly && (compact ? "Schedule Call" : "Schedule a Call")}
      </button>
      {open &&
        createPortal(
          <dialog
            ref={dialog}
            className="schedule-dialog"
            aria-labelledby={titleId}
            onCancel={(event) => {
              event.preventDefault();
              setOpen(false);
            }}
            onClick={(event) => {
              if (event.target !== event.currentTarget) return;
              const bounds = event.currentTarget.getBoundingClientRect();
              if (
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom
              )
                setOpen(false);
            }}
          >
            <div className="schedule-dialog-heading">
              <div>
                <h2 id={titleId}>Book a call with {DATA.name}</h2>
                <p>
                  Pick a time for a 30-minute conversation about your project.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close booking calendar"
                onClick={() => setOpen(false)}
                autoFocus
              >
                <X size={24} />
              </button>
            </div>
            <iframe
              src={`${DATA.schedulingUrl}?hide_gdpr_banner=0&primary_color=3155ff`}
              title="Schedule a 30-minute call with Lee Ming"
            />
            <div className="schedule-dialog-footer">
              Calendar not loading?{" "}
              <a
                href={DATA.schedulingUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Calendly in a new tab
              </a>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
