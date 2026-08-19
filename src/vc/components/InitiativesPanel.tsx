import React from 'react';
import './InitiativesPanel.css';
import { CsvExportButton } from './CsvExportButton';

export interface Initiative {
  id: string;
  name: string;
  application: string;
  owner: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  status: string;
  volatilityScore: number;
}

interface InitiativesPanelProps {
  title?: string;
  initiatives: Initiative[];
  filename?: string;
}

const csvColumns = ['id', 'name', 'application', 'owner', 'priority', 'status', 'volatilityScore'];

export function InitiativesPanel({
  title = 'Initiatives',
  initiatives,
  filename = 'initiatives.csv',
}: InitiativesPanelProps) {
  return (
    <div className="vc-initiatives">
      <div className="vc-initiatives__header">
        <p className="vc-initiatives__title">{title}</p>
        <CsvExportButton
          data={initiatives}
          columns={csvColumns}
          filename={filename}
          label="Export CSV"
          className="vc-initiatives__export"
        />
      </div>

      <table className="vc-initiatives__table">
        <thead>
          <tr>
            <th scope="col">Initiative</th>
            <th scope="col">Application</th>
            <th scope="col">Owner</th>
            <th scope="col">Priority</th>
            <th scope="col">Status</th>
            <th scope="col">Volatility</th>
          </tr>
        </thead>
        <tbody>
          {initiatives.map((initiative) => (
            <tr key={initiative.id}>
              <td>{initiative.name}</td>
              <td>{initiative.application}</td>
              <td>{initiative.owner}</td>
              <td>
                <span
                  className={`vc-initiatives__priority vc-initiatives__priority--${initiative.priority.toLowerCase()}`}
                >
                  {initiative.priority}
                </span>
              </td>
              <td>{initiative.status}</td>
              <td>{initiative.volatilityScore}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
