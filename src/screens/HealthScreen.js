import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../theme/colors';
import { aiRisks, behaviorData } from '../theme/mockData';
import { Badge, Card, SectionTitle, ProgressBar } from '../components/UIComponents';

const behaviorColors = {
  teal: colors.tealMid,
  green: colors.greenMid,
  amber: colors.amberMid,
};

export default function HealthScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <View style={styles.screenHeader}>
        <Text style={styles.screenTitle}>Santé &amp; IA</Text>
      </View>

      {/* ── Vitals Grid ── */}
      <View style={styles.vitalsGrid}>
        {[
          { val: '38.4°C', lbl: 'Temp. moy. troupeau', color: colors.green },
          { val: '87%', lbl: 'Activité normale', color: colors.teal },
          { val: '3', lbl: 'Risques détectés', color: colors.amber },
          { val: '4', lbl: 'Chaleurs détectées', color: colors.green },
        ].map((v) => (
          <View key={v.lbl} style={styles.vitalCard}>
            <Text style={[styles.vitalVal, { color: v.color }]}>{v.val}</Text>
            <Text style={styles.vitalLbl}>{v.lbl}</Text>
          </View>
        ))}
      </View>

      {/* ── AI Risks ── */}
      <SectionTitle>Prédictions IA — Risques</SectionTitle>

      {aiRisks.map((risk) => (
        <Card key={risk.id}>
          <View style={styles.riskHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.riskTitle}>{risk.cowName}</Text>
              <Text style={styles.riskName}>{risk.risk}</Text>
            </View>
            <View style={styles.riskBadgeCol}>
              <Badge type={risk.severity} label={`${risk.probability}%`} />
            </View>
          </View>
          <Text style={styles.riskDesc}>{risk.description}</Text>

          {risk.severity === 'warn' && (
            <TouchableOpacity style={styles.aiBtn}>
              <Text style={styles.aiBtnText}>🤖 Demander conseil au vétérinaire</Text>
            </TouchableOpacity>
          )}
        </Card>
      ))}

      {/* ── Behavior ── */}
      <SectionTitle>Comportement — Dernières 6h</SectionTitle>
      <Card>
        {behaviorData.map((b) => (
          <View key={b.label} style={{ marginBottom: 10 }}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>{b.label}</Text>
              <Text
                style={[
                  styles.progressVal,
                  { color: behaviorColors[b.color] || colors.greenMid },
                ]}
              >
                {b.value}%
              </Text>
            </View>
            <ProgressBar
              value={b.value}
              color={behaviorColors[b.color] || colors.greenMid}
            />
          </View>
        ))}
      </Card>

      {/* ── Health Summary ── */}
      <SectionTitle>Résumé santé — 30 jours</SectionTitle>
      <Card>
        {[
          { label: 'Consultations vétérinaires', val: '3', icon: '🩺' },
          { label: 'Traitements administrés', val: '5', icon: '💊' },
          { label: 'Anomalies détectées par IA', val: '8', icon: '🔍' },
          { label: 'Taux de détection précoce', val: '87%', icon: '🎯' },
        ].map((item, i) => (
          <View
            key={item.label}
            style={[
              styles.summaryRow,
              i < 3 && { borderBottomWidth: 0.5, borderBottomColor: '#f0ede6' },
            ]}
          >
            <Text style={styles.summaryIcon}>{item.icon}</Text>
            <Text style={styles.summaryLabel}>{item.label}</Text>
            <Text style={styles.summaryVal}>{item.val}</Text>
          </View>
        ))}
      </Card>

      {/* ── Upcoming Events ── */}
      <SectionTitle>Prochains événements</SectionTitle>
      <Card>
        {[
          {
            date: '27 Mar',
            event: "Insémination — Samira #05",
            type: 'info',
          },
          {
            date: '02 Avr',
            event: 'Contrôle laitier mensuel',
            type: 'ok',
          },
          {
            date: '15 Avr',
            event: 'Vélage prévu — Hana #18',
            type: 'warn',
          },
        ].map((e, i) => (
          <View
            key={e.date}
            style={[
              styles.eventRow,
              i < 2 && { borderBottomWidth: 0.5, borderBottomColor: '#f0ede6' },
            ]}
          >
            <View style={[styles.eventDate, { backgroundColor: colors.greenLight }]}>
              <Text style={styles.eventDateText}>{e.date}</Text>
            </View>
            <Text style={styles.eventLabel}>{e.event}</Text>
            <Badge type={e.type} label="Prévu" />
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, paddingBottom: 30 },

  screenHeader: {
    marginBottom: 14,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    fontFamily: 'monospace',
  },

  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 4,
  },
  vitalCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: colors.border,
  },
  vitalVal: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: 'monospace',
  },
  vitalLbl: { fontSize: 10, color: colors.grayMid, marginTop: 3, textAlign: 'center' },

  // Risk cards
  riskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  riskTitle: { fontSize: 13, fontWeight: '700', color: colors.text },
  riskName: { fontSize: 12, color: colors.grayMid, marginTop: 2 },
  riskBadgeCol: { marginLeft: 8 },
  riskDesc: { fontSize: 12, color: colors.gray, lineHeight: 18 },
  aiBtn: {
    marginTop: 10,
    backgroundColor: colors.amberLight,
    borderRadius: 8,
    padding: 9,
    alignItems: 'center',
  },
  aiBtnText: { fontSize: 11, fontWeight: '700', color: colors.amber },

  // Behavior
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: { fontSize: 12, color: colors.grayMid },
  progressVal: { fontSize: 11, fontWeight: '700' },

  // Summary
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 10,
  },
  summaryIcon: { fontSize: 16, width: 24, textAlign: 'center' },
  summaryLabel: { flex: 1, fontSize: 13, color: colors.text },
  summaryVal: {
    fontFamily: 'monospace',
    fontSize: 14,
    fontWeight: '700',
    color: colors.green,
  },

  // Events
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 10,
  },
  eventDate: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    minWidth: 60,
    alignItems: 'center',
  },
  eventDateText: { fontSize: 10, fontWeight: '700', color: colors.green },
  eventLabel: { flex: 1, fontSize: 12, color: colors.text },
});
