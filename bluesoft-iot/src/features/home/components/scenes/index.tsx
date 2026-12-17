import type { ComponentType } from 'react'
import type { ProjectScene } from '../../data/projects'
import { AgentScene } from './AgentScene'
import { CommunityScene } from './CommunityScene'
import { ErpScene } from './ErpScene'
import { MachineScene } from './MachineScene'
import { TransportScene } from './TransportScene'
import { WarehouseScene } from './WarehouseScene'

const scenes: Record<ProjectScene, ComponentType> = {
  machine: MachineScene,
  warehouse: WarehouseScene,
  transport: TransportScene,
  agent: AgentScene,
  community: CommunityScene,
  erp: ErpScene,
}

export function Scene({ scene }: { scene: ProjectScene }) {
  const Component = scenes[scene]
  return <Component />
}
