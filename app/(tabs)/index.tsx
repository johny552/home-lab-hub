import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ScreenContainer } from "@/components/screen-container";

const C = { bg: "#090909", panel: "#161616", panel2: "#222222", line: "#393939", text: "#F8F8F8", muted: "#A6A6A6", lime: "#F5D64F", amber: "#F5D64F", red: "#D7D7D7", green: "#F8F8F8" };
type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

function SectionTitle({ title, action }: { title: string; action?: string }) {
  return <View style={s.sectionHead}><Text style={s.sectionTitle}>{title}</Text>{action ? <Text style={s.link}>{action}</Text> : null}</View>;
}
function Status({ label, color = C.green }: { label: string; color?: string }) {
  return <View style={s.status}><View style={[s.dot, { backgroundColor: color }]} /><Text style={[s.statusText, { color }]}>{label}</Text></View>;
}
function Card({ children, style }: { children: React.ReactNode; style?: object }) {
  return <View style={[s.card, style]}>{children}</View>;
}

export default function HomeScreen() {
  const [notice, setNotice] = useState("");
  return (
    <ScreenContainer containerClassName="bg-background" className="p-0">
      <ScrollView contentContainerStyle={s.page} showsVerticalScrollIndicator={false}>
        <View style={s.topline}>
          <View style={s.brand}><View style={s.brandMark}><MaterialCommunityIcons name="server-network-outline" size={20} color={C.lime} /></View><Text style={s.brandName}>HOMELAB<Text style={{ color: C.lime }}> / HUB</Text></Text></View>
          <TouchableOpacity onPress={() => setNotice("Local demo profile · no account linked")} style={s.avatar}><MaterialCommunityIcons name="account-outline" size={21} color={C.text} /></TouchableOpacity>
        </View>
        <View style={s.greeting}><Text style={s.eyebrow}>HOME WORKSPACE</Text><Text style={s.title}>Your lab, in one view.</Text><Text style={s.subtitle}>Computers, repositories and isolated workspaces.</Text></View>
        <TouchableOpacity activeOpacity={0.85} onPress={() => setNotice("Demo mode: no remote runner is configured.")} style={s.banner}>
          <View style={s.bannerIcon}><MaterialCommunityIcons name="shield-lock-outline" size={22} color={C.lime} /></View>
          <View style={{ flex: 1 }}><Text style={s.bannerTitle}>SAFE MODE · DEMO</Text><Text style={s.bannerBody}>No commands are running. Connect a remote runner later.</Text></View>
          <MaterialCommunityIcons name="chevron-right" size={22} color={C.muted} />
        </TouchableOpacity>
        <SectionTitle title="COMPUTERS" action="2 DEMO" />
        <View style={{ gap: 10 }}>
          <Card><View style={s.row}><View style={s.deviceIcon}><MaterialCommunityIcons name="laptop" size={20} color={C.lime} /></View><View style={s.flex}><Text style={s.cardTitle}>Studio PC</Text><Text style={s.meta}>Windows 11 Pro · 192.168.1.42</Text></View><Status label="DEMO" color={C.amber} /></View><View style={s.cardFoot}><Text style={s.mini}>Last seen · sample data</Text><MaterialCommunityIcons name="dots-horizontal" size={20} color={C.muted} /></View></Card>
          <Card><View style={s.row}><View style={s.deviceIcon}><MaterialCommunityIcons name="server" size={20} color={C.lime} /></View><View style={s.flex}><Text style={s.cardTitle}>NAS Node</Text><Text style={s.meta}>Ubuntu 24.04 · 192.168.1.18</Text></View><Status label="OFFLINE" color={C.muted} /></View><View style={s.cardFoot}><Text style={s.mini}>Not connected · sample data</Text><MaterialCommunityIcons name="dots-horizontal" size={20} color={C.muted} /></View></Card>
        </View>
        <TouchableOpacity style={s.addRow} onPress={() => setNotice("Pairing is a concept preview. No agent or computer is connected.")}><MaterialCommunityIcons name="plus-circle-outline" size={19} color={C.lime} /><Text style={s.addText}>Add a computer with pairing code</Text><MaterialCommunityIcons name="arrow-right" size={18} color={C.lime} /></TouchableOpacity>
        <SectionTitle title="WORKSPACES" action="VIEW ALL" />
        <Card style={s.workspaceCard}><View style={s.row}><View style={[s.deviceIcon, { backgroundColor: "#282828" }]}><MaterialCommunityIcons name="cube-outline" size={21} color={C.lime} /></View><View style={s.flex}><Text style={s.cardTitle}>api-playground</Text><Text style={s.meta}>Ubuntu · isolated container</Text></View><Status label="DEMO" color={C.amber} /></View><View style={s.rule} /><View style={s.row}><View style={s.metric}><Text style={s.mini}>RUNTIME</Text><Text style={s.metricValue}>Ubuntu 24.04</Text></View><View style={s.metric}><Text style={s.mini}>ISOLATION</Text><Text style={s.metricValue}>Container · demo</Text></View><TouchableOpacity onPress={() => setNotice("Terminal preview only. Commands are disabled.")} style={s.terminalBtn}><MaterialCommunityIcons name="console" size={17} color={C.bg} /><Text style={s.terminalBtnText}>OPEN</Text></TouchableOpacity></View></Card>
        <Card style={s.terminalPreview}><View style={s.row}><View style={s.liveDot} /><Text style={s.mini}>TERMINAL PREVIEW</Text><Text style={[s.mini, { marginLeft: "auto" }]}>READ ONLY</Text></View><Text style={s.command}><Text style={{ color: C.lime }}>lab</Text><Text style={{ color: C.muted }}> ~ </Text><Text style={{ color: C.text }}>git status</Text></Text><Text style={s.response}>No remote runner connected. This is sample output.</Text><Text style={s.prompt}><Text style={{ color: C.lime }}>›</Text> command execution disabled</Text></Card>
        {notice ? <TouchableOpacity onPress={() => setNotice("")} style={s.notice}><Text style={s.noticeText}>{notice}  <Text style={{ color: C.lime }}>×</Text></Text></TouchableOpacity> : null}
        <View style={{ height: 20 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const s = StyleSheet.create({ page: { padding: 20, paddingBottom: 32, gap: 16, backgroundColor: C.bg }, topline: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 4 }, brand: { flexDirection: "row", alignItems: "center", gap: 9 }, brandMark: { width: 34, height: 34, backgroundColor: C.panel2, borderRadius: 11, alignItems: "center", justifyContent: "center", borderColor: C.line, borderWidth: 1 }, brandName: { color: C.text, letterSpacing: 1.5, fontSize: 12, fontWeight: "900" }, avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: C.panel, borderColor: C.line, borderWidth: 1, alignItems: "center", justifyContent: "center" }, greeting: { marginTop: 8, gap: 4 }, eyebrow: { color: C.lime, fontSize: 10, fontWeight: "800", letterSpacing: 2 }, title: { color: C.text, fontSize: 30, fontWeight: "900", letterSpacing: -0.8 }, subtitle: { color: C.muted, fontSize: 13 }, banner: { backgroundColor: "#202020", borderColor: "#474747", borderWidth: 1, borderRadius: 16, padding: 14, flexDirection: "row", alignItems: "center", gap: 12 }, bannerIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: "#373737", alignItems: "center", justifyContent: "center" }, bannerTitle: { color: C.lime, fontSize: 10, fontWeight: "900", letterSpacing: 1.2 }, bannerBody: { color: "#D4DDCA", fontSize: 12, marginTop: 4, flexShrink: 1 }, sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 2 }, sectionTitle: { color: C.muted, fontSize: 10, fontWeight: "900", letterSpacing: 1.8 }, link: { color: C.lime, fontSize: 10, fontWeight: "800", letterSpacing: 1 }, card: { backgroundColor: C.panel, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: C.line }, row: { flexDirection: "row", alignItems: "center", gap: 11 }, flex: { flex: 1 }, deviceIcon: { height: 38, width: 38, alignItems: "center", justifyContent: "center", borderRadius: 12, backgroundColor: C.panel2 }, cardTitle: { color: C.text, fontSize: 14, fontWeight: "700" }, meta: { color: C.muted, fontSize: 11, marginTop: 3 }, status: { flexDirection: "row", alignItems: "center", gap: 5 }, dot: { width: 6, height: 6, borderRadius: 3 }, statusText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.8 }, cardFoot: { borderTopWidth: 1, borderTopColor: C.line, marginTop: 12, paddingTop: 9, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, mini: { color: C.muted, fontSize: 9, fontWeight: "700", letterSpacing: 0.9 }, addRow: { height: 40, marginTop: -5, marginBottom: -2, flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 5 }, addText: { color: C.lime, fontSize: 12, fontWeight: "700", flex: 1 }, workspaceCard: { gap: 12 }, rule: { height: 1, backgroundColor: C.line }, metric: { flex: 1 }, metricValue: { color: C.text, fontSize: 10, marginTop: 5, fontWeight: "600" }, terminalBtn: { backgroundColor: C.lime, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, flexDirection: "row", alignItems: "center", gap: 5 }, terminalBtnText: { color: C.bg, fontWeight: "900", fontSize: 9, letterSpacing: 1 }, terminalPreview: { backgroundColor: "#101010", borderColor: "#343434", gap: 10 }, liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.amber }, command: { fontFamily: "monospace", fontSize: 12 }, response: { color: C.muted, fontFamily: "monospace", fontSize: 10 }, prompt: { color: C.muted, fontFamily: "monospace", fontSize: 10, paddingTop: 8, borderTopWidth: 1, borderTopColor: C.line }, notice: { padding: 12, borderRadius: 12, backgroundColor: "#272727", borderWidth: 1, borderColor: "#5A5A5A" }, noticeText: { color: C.text, fontSize: 12, lineHeight: 18 } });
