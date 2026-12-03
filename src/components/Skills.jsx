"use client";

import { motion } from "motion/react";
import { SkillCard } from "./SkillCard";
import data from "@/data/index.json";

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035 } },
};

export const SkillsSection = () => {
  return (
    <div className="relative flex flex-col gap-6 @container">
      {data.skills.data.map((category) => (
        <div key={category.category}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {category.category}
          </h3>
          <motion.ul
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="grid grid-cols-2 gap-3 @sm:grid-cols-3 @xl:grid-cols-4 @3xl:grid-cols-5"
          >
            {category.items.map((skill) => (
              <SkillCard
                key={skill.name}
                name={skill.name}
                icon={skill.icon}
                color={skill.color}
              />
            ))}
          </motion.ul>
        </div>
      ))}
    </div>
  );
};
