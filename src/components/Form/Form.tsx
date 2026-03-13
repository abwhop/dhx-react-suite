import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import { Slider } from "../Slider";
import { Combobox } from "../Combobox";
import { Timepicker, TimeValue } from "../Timepicker";
import T from "../../tokens";

export interface FormFieldOption { value: string; label?: string; }

export interface FormField {
  type?:          "input" | "textarea" | "select" | "checkbox" | "radio" | "slider" | "combo" |
                  "datepicker" | "timepicker" | "fieldset" | "spacer" | "text" | "toggle" | "colorpicker";
  name:           string;
  label?:         string;
  labelWidth?:    number;
  labelPosition?: "top" | "left";
  placeholder?:   string;
  required?:      boolean;
  disabled?:      boolean;
  value?:         unknown;
  inputType?:     string;
  icon?:          React.ReactNode;
  offIcon?:       React.ReactNode;
  text?:          string;
  offText?:       string;
  helpMessage?:   string;
  options?:       FormFieldOption[];
  data?:          { id?: string; value: string }[];
  multiselection?: boolean;
  min?:           number;
  max?:           number;
  step?:          number;
  range?:         boolean;
  height?:        number;
  rows?:          FormField[];
  padding?:       string | number;
  width?:         string | number;
}

export interface FormConfig {
  rows?:         (FormField | FormField[])[];
  padding?:      string | number;
  width?:        string | number;
  labelWidth?:   number;
  buttons?:      boolean;
  buttonAlign?:  "flex-start" | "center" | "flex-end";
  submitText?:   string;
  resetButton?:  boolean;
  resetText?:    string;
}

export interface FormProps {
  config?:        FormConfig;
  defaultValues?: Record<string, unknown>;
  onSubmit?:      (values: Record<string, unknown>) => void | Promise<void>;
  style?:         React.CSSProperties;
}

export function Form({ config = {}, defaultValues = {}, onSubmit, style }: FormProps) {
  const [values,      setValues]      = useState<Record<string, unknown>>(defaultValues);
  const [errors,      setErrors]      = useState<Record<string, string | null>>({});
  const [openPicker,  setOpenPicker]  = useState<string | null>(null);
  useEffect(injectStyles, []);

  const set = (name: string, val: unknown) => {
    setValues(v => ({ ...v, [name]: val }));
    setErrors(e => ({ ...e, [name]: null }));
  };

  const collectFields = (rows: (FormField | FormField[])[]): FormField[] => {
    const out: FormField[] = [];
    rows.flat().forEach(f => {
      if (!f || typeof f !== "object" || !("name" in f)) return;
      out.push(f);
      if (f.type === "fieldset" && f.rows) out.push(...collectFields(f.rows));
    });
    return out;
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    collectFields(config.rows || []).forEach(f => {
      if (f.required && !values[f.name])
        errs[f.name] = `${f.label || f.name} is required`;
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const renderField = (field: FormField): React.ReactNode => {
    const val = (values[field.name] ?? field.value ?? "") as string;
    const err = errors[field.name];

    // label width: field-level override or config-level default
    const lw     = field.labelWidth ?? config.labelWidth;
    const inline = lw !== undefined || field.labelPosition === "left";

    /* ── fieldset ── */
    if (field.type === "fieldset") return (
      <fieldset key={field.name} style={{ border: `1px solid ${T.border}`, borderRadius: T.r, padding: "12px 16px", marginBottom: 14 }}>
        <legend style={{ fontSize: 12, fontWeight: 700, color: T.textSec, padding: "0 6px" }}>{field.label}</legend>
        {(field.rows || []).map(f => renderField(f))}
      </fieldset>
    );

    if (field.type === "spacer") return (
      <div key={field.name} style={{ height: field.height || 16 }} />
    );

    /* ── shared sub-elements ── */
    const labelStyle: React.CSSProperties = lw
      ? { minWidth: lw, width: lw, flexShrink: 0, paddingTop: 8, boxSizing: "border-box" }
      : {};
    const labelEl = field.label
      ? <label key="lbl" className="dhx dhx-label" style={{ display: "flex", gap: 4, ...labelStyle }}>
          {field.label}{field.required && <span style={{ color: T.danger }}>*</span>}
        </label>
      : null;
    const errEl  = err  ? <div style={{ fontSize: 11, color: T.danger, marginTop: 3 }}>{err}</div> : null;
    const helpEl = field.helpMessage
      ? <div style={{ fontSize: 11, color: T.textMut, marginTop: 3 }}>ⓘ {field.helpMessage}</div>
      : null;

    const common = { key: field.name, className: "dhx-form-group" };

    /* wrap(content) handles both inline and stacked layouts */
    const wrap = (content: React.ReactNode) => inline ? (
      <div {...common} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
        {labelEl}
        <div style={{ flex: 1, minWidth: 0 }}>{content}{errEl}{helpEl}</div>
      </div>
    ) : (
      <div {...common}>
        {labelEl}
        {content}
        {errEl}
        {helpEl}
      </div>
    );

    /* ── input ── */
    if (!field.type || field.type === "input") return wrap(
      <div className="dhx-input-wrap">
        {field.icon && <span className="dhx-input-icon">{field.icon}</span>}
        <input className={`dhx dhx-input${field.icon ? " dhx-input--with-icon" : ""}`}
          style={{ borderColor: err ? T.danger : undefined }}
          type={field.inputType || "text"} placeholder={field.placeholder}
          value={val} onChange={e => set(field.name, e.target.value)} disabled={field.disabled} />
      </div>
    );

    /* ── textarea ── */
    if (field.type === "textarea") return wrap(
      <textarea className="dhx dhx-input"
        style={{ height: 80, resize: "vertical", padding: "8px 10px" }}
        placeholder={field.placeholder} value={val}
        onChange={e => set(field.name, e.target.value)} />
    );

    /* ── select ── */
    if (field.type === "select") return wrap(
      <select className="dhx dhx-input" value={val} onChange={e => set(field.name, e.target.value)} style={{ cursor: "pointer" }}>
        <option value="">— Select —</option>
        {(field.options || []).map(o => <option key={o.value} value={o.value}>{o.label || o.value}</option>)}
      </select>
    );

    /* ── datepicker ── */
    if (field.type === "datepicker") return wrap(
      <input type="date" className="dhx dhx-input" value={val} onChange={e => set(field.name, e.target.value)} />
    );

    /* ── timepicker (popup) ── */
    if (field.type === "timepicker") {
      const tv: TimeValue = (values[field.name] as TimeValue) ?? { h: 12, m: 0, ampm: "AM" };
      const hasVal = !!(values[field.name]);
      const display = hasVal
        ? `${String(tv.h).padStart(2,"0")}:${String(tv.m).padStart(2,"0")}${tv.ampm ? " " + tv.ampm : ""}`
        : (field.placeholder || "Click to select");
      const trigger = (
        <div style={{ position: "relative" }}>
          <div className="dhx dhx-input"
            style={{ cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}
            onClick={() => setOpenPicker(openPicker === field.name ? null : field.name)}>
            <span style={{ color: hasVal ? T.text : T.textMut }}>{display}</span>
            <span style={{ fontSize: 13, color: T.textSec }}>🕐</span>
          </div>
          {openPicker === field.name && (
            <div style={{ position: "absolute", zIndex: 100, top: "calc(100% + 4px)", left: 0 }}>
              <Timepicker value={tv} controls onChange={v => { set(field.name, v); setOpenPicker(null); }} />
            </div>
          )}
        </div>
      );
      return wrap(trigger);
    }

    /* ── colorpicker ── */
    if (field.type === "colorpicker") return wrap(
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input type="color" value={(val as string) || "#000000"} onChange={e => set(field.name, e.target.value)}
          style={{ width: 36, height: 36, padding: 2, border: `1px solid ${T.border}`, borderRadius: T.r, cursor: "pointer", background: "none" }} />
        <span style={{ fontSize: 12, color: T.textSec, fontFamily: "monospace" }}>{(val as string) || "#000000"}</span>
      </div>
    );

    /* ── text (static) ── */
    if (field.type === "text") return wrap(
      <p style={{ margin: "6px 0", fontSize: 13, color: T.text }}>{field.value as string}</p>
    );

    /* ── checkbox ── */
    if (field.type === "checkbox") return (
      <div {...common}>
        {inline
          ? <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {/* push checkbox to label-width offset */}
              {lw && <div style={{ width: lw, flexShrink: 0 }} />}
              <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <input type="checkbox" checked={!!val} onChange={e => set(field.name, e.target.checked)} style={{ width: 16, height: 16, accentColor: T.primary, cursor: "pointer" }} />
                <span style={{ fontSize: 13 }}>{field.label}</span>
              </label>
            </div>
          : <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <input type="checkbox" checked={!!val} onChange={e => set(field.name, e.target.checked)} style={{ width: 16, height: 16, accentColor: T.primary, cursor: "pointer" }} />
              <span style={{ fontSize: 13 }}>{field.label}</span>
            </label>
        }
        {helpEl}
      </div>
    );

    /* ── radio ── */
    if (field.type === "radio") {
      const options = (field.options || []).map(o => (
        <label key={o.value} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 13 }}>
          <input type="radio" name={field.name} value={o.value} checked={val === o.value}
            onChange={() => set(field.name, o.value)} style={{ accentColor: T.primary, cursor: "pointer" }} />
          {o.label || o.value}
        </label>
      ));
      return wrap(
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", paddingTop: 8 }}>{options}</div>
      );
    }

    /* ── slider ── */
    if (field.type === "slider") return inline ? (
      <div {...common} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
        {labelEl}
        <div style={{ flex: 1 }}>
          <Slider min={field.min} max={field.max} step={field.step}
            value={(val as unknown as number) || field.min} range={field.range}
            onChange={v => set(field.name, v)} />
          {helpEl}
        </div>
      </div>
    ) : (
      <div {...common}>
        <Slider label={field.label} min={field.min} max={field.max} step={field.step}
          value={(val as unknown as number) || field.min} range={field.range}
          onChange={v => set(field.name, v)} />
        {helpEl}
      </div>
    );

    /* ── combo ── */
    if (field.type === "combo") return inline ? (
      <div {...common} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
        {labelEl}
        <div style={{ flex: 1 }}>
          <Combobox data={field.data || []} multiselection={field.multiselection}
            placeholder={field.placeholder || "Select..."}
            value={(val as string) || (field.multiselection ? [] : null)}
            onChange={v => set(field.name, v)} />
          {errEl}{helpEl}
        </div>
      </div>
    ) : (
      <div {...common}>
        <Combobox label={field.label} data={field.data || []} multiselection={field.multiselection}
          placeholder={field.placeholder || "Select..."}
          value={(val as string) || (field.multiselection ? [] : null)}
          onChange={v => set(field.name, v)} />
        {errEl}{helpEl}
      </div>
    );

    /* ── toggle ── */
    if (field.type === "toggle") {
      const isOn = !!val;
      const icon    = isOn ? field.icon    : (field.offIcon  || field.icon);
      const txt     = isOn ? (field.text || field.label) : (field.offText || field.text || field.label);
      return (
        <div {...common}>
          {inline && lw && <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: lw, flexShrink: 0 }} />
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <Switch on={isOn} onClick={() => set(field.name, !val)} />
              {icon && <span style={{ fontSize: 16 }}>{icon}</span>}
              {txt && <span style={{ fontSize: 13 }}>{txt}</span>}
            </label>
          </div>}
          {!inline && <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
            <Switch on={isOn} onClick={() => set(field.name, !val)} />
            {icon && <span style={{ fontSize: 16 }}>{icon}</span>}
            {txt && <span style={{ fontSize: 13 }}>{txt}</span>}
          </label>}
          {helpEl}
        </div>
      );
    }

    return null;
  };

  const renderRows = (rows: (FormField | FormField[])[]) =>
    rows.map((row, i) =>
      Array.isArray(row)
        ? <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>{row.map(renderField)}</div>
        : renderField(row)
    );

  return (
    <div className="dhx" style={{ padding: config.padding || 0, width: config.width || "100%", ...style }}>
      {renderRows(config.rows || [])}
      {(config.buttons || onSubmit) && (
        <div style={{ display: "flex", gap: 8, justifyContent: config.buttonAlign || "flex-start", marginTop: 8 }}>
          <button className="dhx dhx-btn dhx-btn-primary" onClick={() => validate() && onSubmit?.(values)}>
            {config.submitText || "Submit"}
          </button>
          {config.resetButton !== false &&
            <button className="dhx dhx-btn dhx-btn-secondary" onClick={() => { setValues(defaultValues); setErrors({}); }}>
              {config.resetText || "Reset"}
            </button>
          }
        </div>
      )}
    </div>
  );
}

function Switch({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <div style={{ position: "relative", width: 40, height: 22, flexShrink: 0 }} onClick={onClick}>
      <div style={{ width: 40, height: 22, borderRadius: 11, background: on ? T.primary : T.border, transition: "background 0.2s" }} />
      <div style={{ position: "absolute", top: 3, left: on ? 21 : 3, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,.3)" }} />
    </div>
  );
}
