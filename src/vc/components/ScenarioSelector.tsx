import React from 'react';
import './ScenarioSelector.css';

export interface ScenarioParameter {
  key: string;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number;
}

interface ScenarioSelectorProps {
  title?: string;
  parameters: ScenarioParameter[];
  values: Record<string, number>;
  onChange: (key: string, value: number) => void;
  onReset?: () => void;
}

export function ScenarioSelector({
  title,
  parameters,
  values,
  onChange,
  onReset,
}: ScenarioSelectorProps) {
  return (
    <div className="vc-scenario">
      <div className="vc-scenario__header">
        {title && <p className="vc-scenario__title">{title}</p>}
        {onReset && (
          <button type="button" className="vc-scenario__reset" onClick={onReset}>
            Reset
          </button>
        )}
      </div>

      {parameters.map((param) => {
        const min = param.min ?? 0;
        const max = param.max ?? 100;
        const step = param.step ?? 1;
        const value = values[param.key] ?? param.defaultValue;
        return (
          <div className="vc-scenario__row" key={param.key}>
            <label className="vc-scenario__label" htmlFor={`vc-scenario-${param.key}`}>
              {param.label}
            </label>
            <input
              id={`vc-scenario-${param.key}`}
              className="vc-scenario__slider"
              type="range"
              min={min}
              max={max}
              step={step}
              value={value}
              aria-valuetext={`${value}`}
              onChange={(e) => onChange(param.key, Number(e.target.value))}
            />
            <span className="vc-scenario__value">{value}</span>
          </div>
        );
      })}
    </div>
  );
}
