import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Heatmap, type HeatmapDatum } from './components/Heatmap';
import { ScenarioSelector, type ScenarioParameter } from './components/ScenarioSelector';
import { InitiativesPanel, type Initiative } from './components/InitiativesPanel';

const applications = ['Billing Service', 'CRM', 'Data Warehouse', 'Order Gateway', 'Auth Platform'];
const periods = ['Q1', 'Q2', 'Q3', 'Q4'];

const sampleData: HeatmapDatum[] = [
  { row: 'Billing Service', column: 'Q1', value: 22 },
  { row: 'Billing Service', column: 'Q2', value: 35 },
  { row: 'Billing Service', column: 'Q3', value: 41 },
  { row: 'Billing Service', column: 'Q4', value: 18 },
  { row: 'CRM', column: 'Q1', value: 60 },
  { row: 'CRM', column: 'Q2', value: 72 },
  { row: 'CRM', column: 'Q3', value: 55 },
  { row: 'CRM', column: 'Q4', value: 48 },
  { row: 'Data Warehouse', column: 'Q1', value: 12 },
  { row: 'Data Warehouse', column: 'Q2', value: 15 },
  { row: 'Data Warehouse', column: 'Q3', value: 9 },
  { row: 'Data Warehouse', column: 'Q4', value: 20 },
  { row: 'Order Gateway', column: 'Q1', value: 88 },
  { row: 'Order Gateway', column: 'Q2', value: 91 },
  { row: 'Order Gateway', column: 'Q3', value: 76 },
  { row: 'Order Gateway', column: 'Q4', value: 82 },
  { row: 'Auth Platform', column: 'Q1', value: 40 },
  { row: 'Auth Platform', column: 'Q2', value: 38 },
  { row: 'Auth Platform', column: 'Q3', value: 45 },
  { row: 'Auth Platform', column: 'Q4', value: 30 },
];

const scenarioParameters: ScenarioParameter[] = [
  { key: 'marketStress', label: 'Market stress', defaultValue: 50 },
  { key: 'rateShock', label: 'Rate shock', defaultValue: 50 },
  { key: 'liquidityCrunch', label: 'Liquidity crunch', defaultValue: 50 },
  { key: 'geopoliticalRisk', label: 'Geopolitical risk', defaultValue: 50 },
];

const defaultScenarioValues = Object.fromEntries(
  scenarioParameters.map((p) => [p.key, p.defaultValue]),
);

const initiativeSeeds: Omit<Initiative, 'volatilityScore'>[] = [
  {
    id: 'INIT-1',
    name: 'Modernize billing rail',
    application: 'Billing Service',
    owner: 'A. Chen',
    priority: 'High',
    status: 'In progress',
  },
  {
    id: 'INIT-2',
    name: 'CRM data consolidation',
    application: 'CRM',
    owner: 'M. Alvarez',
    priority: 'High',
    status: 'In progress',
  },
  {
    id: 'INIT-3',
    name: 'Warehouse ETL refactor',
    application: 'Data Warehouse',
    owner: 'J. Okafor',
    priority: 'Medium',
    status: 'Planned',
  },
  {
    id: 'INIT-4',
    name: 'Order gateway resiliency',
    application: 'Order Gateway',
    owner: 'S. Patel',
    priority: 'Critical',
    status: 'In progress',
  },
  {
    id: 'INIT-5',
    name: 'Auth platform MFA rollout',
    application: 'Auth Platform',
    owner: 'R. Novak',
    priority: 'Medium',
    status: 'Planned',
  },
];

function App() {
  const [scenarioValues, setScenarioValues] = useState<Record<string, number>>(
    defaultScenarioValues,
  );

  const scenarioAverage =
    Object.values(scenarioValues).reduce((sum, v) => sum + v, 0) / scenarioParameters.length;
  const multiplier = scenarioAverage / 50;

  const adjustedData: HeatmapDatum[] = sampleData.map((d) => ({
    ...d,
    value: Math.min(100, Math.max(0, Math.round(d.value * multiplier))),
  }));

  const initiatives: Initiative[] = initiativeSeeds.map((seed) => {
    const scores = adjustedData.filter((d) => d.row === seed.application).map((d) => d.value);
    const avg = scores.reduce((sum, v) => sum + v, 0) / (scores.length || 1);
    return { ...seed, volatilityScore: Math.round(avg) };
  });

  return (
    <div style={{ padding: 20 }}>
      <h1>Volatility Compass</h1>
      <p>Your LeanIX custom report is running.</p>
      <ScenarioSelector
        title="Scenario inputs"
        parameters={scenarioParameters}
        values={scenarioValues}
        onChange={(key, value) => setScenarioValues((prev) => ({ ...prev, [key]: value }))}
        onReset={() => setScenarioValues(defaultScenarioValues)}
      />
      <div style={{ height: 20 }} />
      <Heatmap
        title="Application volatility by quarter"
        rows={applications}
        columns={periods}
        data={adjustedData}
      />
      <div style={{ height: 20 }} />
      <InitiativesPanel title="Initiatives" initiatives={initiatives} filename="initiatives.csv" />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
