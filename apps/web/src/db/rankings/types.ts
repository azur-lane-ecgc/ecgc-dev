interface BaseFleetRankingProps {
  notes?: string | null
  nameNote?: string | null

  // Rank
  hardarbiter: string | null
  cm: string | null

  // Usage
  consistency?: number | null
  fleetreq?: number | null
  gearreq?: number | null

  // Offense
  lightdmg: number
  mediumdmg: number
  heavydmg: number
  offensivebuff?: number | null
}

/** Describes main fleet rankings, including empty area damage cells. */
export interface MainFleetRankingProps extends BaseFleetRankingProps {
  // Rank
  meta: string | null
  w14mob: string | null
  w14boss: string | null
  w15mob: string | null
  w15boss: string | null
  ex: string | null

  // Usage
  flagreq?: number | null

  // Offense
  aoedmg: number | null
  dmguptime?: number | null

  // Defense
  selfsurvival?: number | null
  aa?: number | null
  rammers?: number | null
  othermain?: number | null
  vgsurvival?: number | null
}

/** Describes vanguard fleet rankings, including empty area damage cells. */
export interface VanguardFleetRankingProps extends BaseFleetRankingProps {
  // Rank
  meta: string | null
  w14mob: string | null
  w14boss: string | null
  w15mob: string | null
  w15boss: string | null
  ex: string | null

  // Offense
  aoedmg: number | null

  // Defense
  selfsurvival?: number | null
  aa?: number | null
  asw?: number | null
  defensivebuff?: number | null
}

export interface SSFleetRankingProps extends BaseFleetRankingProps {
  // Rank
  campaign?: string | null

  // Usage
  flagreq?: number | null
}
