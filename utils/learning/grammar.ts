import type { GrammarRule } from "~/types/modules/grammar-rule";
import type { Database } from "~/supabase/types";

export enum RuleDifficulty {
  BEGINNER = 1,
  INTERMEDIATE = 2,
  ADVANCED = 3,
  EXPERT = 4
}

export const grammarLevelTabs = {
    firstTab : { title: 'Beginner', icon: 'academic', activeBgColorClass: 'bg-success', activeTxtColorClass: 'text-white'},
    secondTab : { title: 'Intermediate', icon: 'trophy', activeBgColorClass: 'bg-info', activeTxtColorClass: 'text-white'},
    thirdTab : { title: 'Advanced', icon: 'rocket', activeBgColorClass: 'bg-error', activeTxtColorClass: 'text-white'}
}

  export function getBorderStyleClassFromGrammarRuleLevel(level: number): string {
    switch (level) {
      case RuleDifficulty.BEGINNER:
        return "border border-rounded border-success";
      case RuleDifficulty.INTERMEDIATE:
        return "border border-rounded border-info";
      case RuleDifficulty.ADVANCED:
        return "border border-rounded border-error";
      case RuleDifficulty.EXPERT:
        return "border border-rounded border-neutral";  
      default:
        return "border border-rounded border-neutral";
    }
  }


  export function getTextStyleClassFromGrammarRuleLevel(level: number): string {
    switch (level) {
      case RuleDifficulty.BEGINNER:
        return "text-success";
      case RuleDifficulty.INTERMEDIATE:
        return "text-info";
      case RuleDifficulty.ADVANCED:
        return "text-error";
      case RuleDifficulty.EXPERT:
        return "text-neutral";  
      default:
        return "text-neutral";  
    }
  }


export function getHoveringBorderStyleClassFromGrammarRuleLevel(level: number): string {
  switch (level) {
    case RuleDifficulty.BEGINNER:
      return "border border-rounded border-slate-300";
    case RuleDifficulty.INTERMEDIATE:
      return "border border-rounded border-slate-300";
    case RuleDifficulty.ADVANCED:
      return "border border-rounded border-slate-300";
    case RuleDifficulty.EXPERT:
      return "border border-rounded border-slate-300";  
    default:
      return "border border-rounded border-slate-300";
  }
}

  export function getBackgroundClassFromGrammarRuleLevel(level: number): string {
    switch (level) {
      case RuleDifficulty.BEGINNER:
        return "bg-success";
      case RuleDifficulty.INTERMEDIATE:
        return "bg-info";
      case RuleDifficulty.ADVANCED:
        return "bg-error";
      case RuleDifficulty.EXPERT:
        return "bg-neutral";
      default:
        return "bg-neutral";
    }
  }

export const parseRules = (modules: Array<Database['public']['Tables']['turkish_grammar_rules']['Row'] & { 'turkish_grammar_scores': Array<{score: number}>}>): Array<GrammarRule & {score: Array<{score: number}>}> => {
  return modules.map((module) => (
    {
      id: module.id,
      ruleName: module.rule_name,
      ruleNameTranslation: module.rule_name_translation,
      difficultyClass: module.difficulty_class,
      intro: module.intro,
      description: module.description,
      highlights: module.highlights,
      extendedDescription: module.extended_description,
      symbol: module.symbol,
      type: module.type,
      bookmarked: module.bookmarked,
    }))
}
