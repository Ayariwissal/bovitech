import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../theme/colors';
import { alerts, milkData } from '../theme/mockData';
import { Badge, Card, SectionTitle, AlertDot, ProgressBar } from '../components/UIComponents';

const MAX_MILK = 200;

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>BoviTech</Text>
            <Text style={styles.headerSub}>Ferme Al-Baraka · Mardi 24 mars</Text>
          </View>
          <View style={styles.onlinePill}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>En ligne</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          {[
            { val: '24', lbl: 'Vaches' },
            { val: '2', lbl: 'Alertes' },
            { val: '186L', lbl: 'Lait/jour' },
          ].map((s) => (
            <View key={s.lbl} style={styles.statBox}>
              <Text style={styles.statVal}>{s.val}</Text>
              <Text style={styles.statLbl}>{s.lbl}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* ── Alertes ── */}
      <SectionTitle>Alertes récentes</SectionTitle>
      <Card>
        {alerts.map((alert, i) => (
          <View
            key={alert.id}
            style={[
              styles.alertRow,
              i < alerts.length - 1 && styles.alertBorder,
            ]}
          >
            <AlertDot type={alert.type} />
            <View style={styles.alertBody}>
              <Text style={styles.alertText}>
                {alert.icon} <Text style={{ fontWeight: '700' }}>{alert.text.split(':')[0]}</Text>
                {alert.text.includes(':') ? ':' + alert.text.split(':')[1] : ''}
              </Text>
              <Text style={styles.alertTime}>{alert.time}</Text>
            </View>
            <Badge type={alert.type} label={alert.label} />
          </View>
        ))}
      </Card>

      {/* ── Milk Chart ── */}
      <SectionTitle>Production de lait — 7 jours</SectionTitle>
      <Card>
        <View style={styles.chartContainer}>
          {milkData.map((d, i) => (
            <View key={d.day} style={styles.barWrapper}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${(d.value / MAX_MILK) * 100}%`,
                    backgroundColor:
                      i === milkData.length - 1 ? colors.greenMid : colors.tealMid,
                  },
                ]}
              />
            </View>
          ))}
        </View>
        <View style={styles.chartLabels}>
          {milkData.map((d) => (
            <Text key={d.day} style={styles.chartLabel}>
              {d.day}
            </Text>
          ))}
        </View>
        <View style={styles.chartFooter}>
          <Text style={styles.chartFooterLabel}>Moy. semaine</Text>
          <Text style={styles.chartFooterVal}>182 L/jour</Text>
        </View>
      </Card>

      {/* ── Herd Status ── */}
      <SectionTitle>Statut du troupeau</SectionTitle>
      <Card>
        <View style={styles.progressRow}>
          <View style={{ flex: 1 }}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>Santé globale</Text>
              <Text style={[styles.progressVal, { color: colors.green }]}>91%</Text>
            </View>
            <ProgressBar value={91} color={colors.greenMid} />
          </View>
          <View style={{ width: 12 }} />
          <View style={{ flex: 1 }}>
            <View style={styles.progressLabelRow}>
              <Text style={styles.progressLabel}>Colliers actifs</Text>
              <Text style={[styles.progressVal, { color: colors.teal }]}>22/24</Text>
            </View>
            <ProgressBar value={91} color={colors.tealMid} />
          </View>
        </View>
        <View style={{ marginTop: 10 }}>
          <View style={styles.progressLabelRow}>
            <Text style={styles.progressLabel}>Vaches en gestation</Text>
            <Text style={[styles.progressVal, { color: colors.amber }]}>4</Text>
          </View>
          <ProgressBar value={16} color={colors.amberMid} />
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 20 },

  // Header
  header: {
    backgroundColor: colors.green,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    marginBottom: 0,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'monospace',
    letterSpacing: -0.5,
  },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  onlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    gap: 6,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#7fff7f',
  },
  onlineText: { color: '#fff', fontSize: 11, fontWeight: '600' },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'monospace',
  },
  statLbl: { fontSize: 10, color: 'rgba(255,255,255,0.75)' },

  // Alerts
  alertRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 10,
  },
  alertBorder: { borderBottomWidth: 0.5, borderBottomColor: '#f0ede6' },
  alertBody: { flex: 1 },
  alertText: { fontSize: 12, color: colors.text, lineHeight: 18 },
  alertTime: { fontSize: 10, color: colors.grayMid, marginTop: 2 },

  // Chart
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 60,
    gap: 4,
    marginBottom: 4,
  },
  barWrapper: { flex: 1, height: '100%', justifyContent: 'flex-end' },
  bar: { borderRadius: 3, width: '100%' },
  chartLabels: { flexDirection: 'row' },
  chartLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 9,
    color: colors.grayMid,
  },
  chartFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  chartFooterLabel: { fontSize: 11, color: colors.grayMid },
  chartFooterVal: {
    fontFamily: 'monospace',
    fontSize: 13,
    fontWeight: '700',
    color: colors.green,
  },

  // Progress
  progressRow: { flexDirection: 'row' },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: { fontSize: 11, color: colors.grayMid },
  progressVal: { fontSize: 11, fontWeight: '700' },
});
