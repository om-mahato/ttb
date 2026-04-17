"use client";

import { useEffect, useRef, useState } from "react";
import { Package, Users, MapPin, Award } from "lucide-react";
import { stats } from "@/data/site-data";
import { MotionWrapper } from "@/components/motion-wrapper";

const iconMap = { Package, Users, MapPin, Award };

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const num = parseInt(target.replace(/\D/g, ""));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 2000;
          const startTime = performance.now();

          function animate(currentTime: number) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            start = Math.floor(eased * num);
            setCount(start);
            if (progress < 1) requestAnimationFrame(animate);
          }
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [num]);

  return (
    <div
      ref={ref}
      className="text-4xl md:text-5xl font-heading font-bold text-primary"
    >
      {count}
      {suffix}
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="section-padding bg-white relative -mt-12 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white p-8 md:p-12 shadow-xl border border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => {
              const Icon = iconMap[stat.icon as keyof typeof iconMap];
              const suffix = stat.value.replace(/[0-9]/g, "");
              return (
                <MotionWrapper key={i} delay={i * 0.1} className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <AnimatedCounter target={stat.value} suffix={suffix} />
                  <p className="mt-2 text-sm font-medium text-muted">
                    {stat.label}
                  </p>
                </MotionWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
