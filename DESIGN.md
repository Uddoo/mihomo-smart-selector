---
name: "Mihomo Smart Selector"
description: "以 Geist 视觉与 Carbon 表格交互组织节点比较、监控证据和确认操作。"
colors:
  light-bg: "#fafafa"
  light-surface: "#fff"
  light-surface-muted: "#f5f5f5"
  light-line: "#e5e5e5"
  light-control-border: "#8c8c8c"
  light-text: "#171717"
  light-muted: "#666"
  light-accent: "#006bdf"
  light-info: "#006bdf"
  light-soft: "#f0f0f0"
  light-primary: "#171717"
  light-primary-hover: "#333"
  light-on-primary: "#fff"
  light-green: "#167047"
  light-good-bg: "#edf8f1"
  light-red: "#c0202b"
  light-bad-bg: "#fff0f0"
  light-warning: "#845a13"
  light-warning-bg: "#fff6e3"
  light-overlay: "#0006"
  dark-bg: "#0a0a0a"
  dark-surface: "#111"
  dark-surface-muted: "#191919"
  dark-line: "#303030"
  dark-control-border: "#737373"
  dark-text: "#ededed"
  dark-muted: "#a1a1a1"
  dark-accent: "#70b7ff"
  dark-info: "#70b7ff"
  dark-soft: "#242424"
  dark-primary: "#ededed"
  dark-primary-hover: "#ccc"
  dark-on-primary: "#0a0a0a"
  dark-green: "#75d4a0"
  dark-good-bg: "#142b20"
  dark-red: "#ff9da4"
  dark-bad-bg: "#351a1d"
  dark-warning: "#eaca89"
  dark-warning-bg: "#3c3323"
  dark-overlay: "#000a"
typography:
  headline:
    fontFamily: "\"Geist\", \"PingFang SC\", \"Microsoft YaHei\", system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.5px"
  title:
    fontFamily: "\"Geist\", \"PingFang SC\", \"Microsoft YaHei\", system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "\"Geist\", \"PingFang SC\", \"Microsoft YaHei\", system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  control:
    fontFamily: "\"Geist\", \"PingFang SC\", \"Microsoft YaHei\", system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
  table-label:
    fontFamily: "\"Geist\", \"PingFang SC\", \"Microsoft YaHei\", system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.5
  evidence:
    fontFamily: "\"Geist Mono\", ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.6
rounded:
  sm: "6px"
  md: "8px"
  dialog: "12px"
  tag: "4px"
  badge: "5px"
  drawer-top: "18px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
components:
  button-primary:
    backgroundColor: "{colors.light-primary}"
    textColor: "{colors.light-on-primary}"
    rounded: "{rounded.sm}"
    padding: "9px 14px"
  button-primary-dark:
    backgroundColor: "{colors.dark-primary}"
    textColor: "{colors.dark-on-primary}"
    rounded: "{rounded.sm}"
    padding: "9px 14px"
  button-primary-hover:
    backgroundColor: "{colors.light-primary-hover}"
    textColor: "{colors.light-on-primary}"
  button-primary-hover-dark:
    backgroundColor: "{colors.dark-primary-hover}"
    textColor: "{colors.dark-on-primary}"
  button-secondary:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-text}"
    typography: "{typography.control}"
    rounded: "{rounded.sm}"
    padding: "9px 14px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.light-muted}"
    rounded: "{rounded.sm}"
    padding: "9px 0 9px 14px"
  search-field:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-text}"
    rounded: "{rounded.sm}"
  navigation-active:
    backgroundColor: "{colors.light-soft}"
    textColor: "{colors.light-text}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  status-healthy:
    backgroundColor: "{colors.light-good-bg}"
    textColor: "{colors.light-green}"
    rounded: "{rounded.badge}"
    padding: "4px 8px"
  panel:
    backgroundColor: "{colors.light-surface}"
    rounded: "{rounded.md}"
    padding: "20px"
  catalog-table:
    backgroundColor: "{colors.light-surface}"
    textColor: "{colors.light-text}"
    rounded: "{rounded.md}"
  monitor-evidence:
    textColor: "{colors.light-text}"
    typography: "{typography.evidence}"
  sample-data:
    backgroundColor: "{colors.light-bg}"
    textColor: "{colors.light-muted}"
    rounded: "{rounded.badge}"
    padding: "4px 8px"
---
