import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  SafeAreaView,
} from 'react-native';
import { colors } from '../theme/colors';
import { cows } from '../theme/mockData';
import { Badge, Card, ProgressBar } from '../components/UIComponents';

const metricColors = {
  green: colors.green,
  amber: colors.amber,
  red: colors.red,
  teal: colors.teal,
};

const avatarBg = {
  danger: { bg: colors.redLight, fg: colors.red },
  warn: { bg: colors.amberLight, fg: colors.amber },
  ok: { bg: colors.greenLight, fg: colors.green },
  info: { bg: colors.tealLight, fg: colors.teal },
};

export default function HerdScreen() {
  const [selected, setSelected] = useState(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Header ── */}
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>Troupeau</Text>
          <TouchableOpacity style={styles.addBtn}>
            <Text style={styles.addBtnText}>+ Ajouter</Text>
          </TouchableOpacity>
        </View>

        {/* ── Cow List ── */}
        <Card style={{ padding: 0, paddingVertical: 4 }}>
          {cows.map((cow, i) => {
            const av = avatarBg[cow.status] || avatarBg.ok;
            return (
              <TouchableOpacity
                key={cow.id}
                onPress={() => setSelected(cow)}
                style={[styles.cowRow, i < cows.length - 1 && styles.rowBorder]}
              >
                <View
                  style={[
                    styles.avatar,
                    { backgroundColor: av.bg },
                  ]}
                >
                  <Text style={{ fontSize: 18 }}>🐄</Text>
                </View>

                <View style={styles.cowInfo}>
                  <Text style={styles.cowName}>
                    {cow.name}{' '}
                    <Text style={styles.cowId}>#{cow.id}</Text>
                  </Text>
                  <Text style={styles.cowMeta}>
                    {cow.breed} · {cow.age} ans · {cow.activity}
                  </Text>
                </View>

                <View style={styles.cowMetric}>
                  <Text
                    style={[
                      styles.metricVal,
                      { color: metricColors[cow.metricColor] || colors.green },
                    ]}
                  >
                    {cow.metric}
                  </Text>
                  {cow.metricUnit ? (
                    <Text style={styles.metricUnit}>{cow.metricUnit}</Text>
                  ) : (
                    <Badge type={cow.status} label={cow.statusLabel} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}

          <View style={{ padding: 12, alignItems: 'center' }}>
            <Text style={styles.moreText}>+ 19 autres vaches</Text>
          </View>
        </Card>
      </ScrollView>

      {/* ── Detail Modal ── */}
      <Modal
        visible={!!selected}
        animationType="slide"
        transparent
        onRequestClose={() => setSelected(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            {selected && (
              <>
                <View style={styles.modalHandle} />
                <View style={styles.modalHeader}>
                  <View>
                    <Text style={styles.modalTitle}>
                      {selected.name} <Text style={styles.modalId}>#{selected.id}</Text>
                    </Text>
                    <Text style={styles.modalBreed}>
                      {selected.breed} · {selected.age} ans
                    </Text>
                  </View>
                  <Badge type={selected.status} label={selected.statusLabel} />
                </View>

                {/* Vitals */}
                <View style={styles.vitalsGrid}>
                  <View style={styles.vitalCard}>
                    <Text style={[styles.vitalVal, { color: colors.green }]}>
                      {selected.temp}°C
                    </Text>
                    <Text style={styles.vitalLbl}>Température</Text>
                  </View>
                  <View style={styles.vitalCard}>
                    <Text style={[styles.vitalVal, { color: colors.teal }]}>
                      {selected.milkToday}L
                    </Text>
                    <Text style={styles.vitalLbl}>Lait aujourd'hui</Text>
                  </View>
                  <View style={styles.vitalCard}>
                    <Text style={[styles.vitalVal, { color: colors.amber }]}>
                      {selected.gestationDay ? `J+${selected.gestationDay}` : '—'}
                    </Text>
                    <Text style={styles.vitalLbl}>Gestation</Text>
                  </View>
                  <View style={styles.vitalCard}>
                    <Text style={[styles.vitalVal, { color: colors.green }]}>
                      {selected.gpsActive ? 'Actif' : 'Inactif'}
                    </Text>
                    <Text style={styles.vitalLbl}>Collier GPS</Text>
                  </View>
                </View>

                {/* Activity */}
                <Text style={styles.detailSection}>Activité (6 dernières heures)</Text>
                {[
                  { label: 'Repos', value: 58, color: colors.tealMid },
                  { label: 'Rumination', value: 22, color: colors.greenMid },
                  { label: 'Marche', value: 15, color: colors.amberMid },
                  { label: 'Alimentation', value: 5, color: colors.greenMid },
                ].map((b) => (
                  <View key={b.label} style={{ marginBottom: 8 }}>
                    <View style={styles.progressLabelRow}>
                      <Text style={styles.progressLabel}>{b.label}</Text>
                      <Text style={{ fontSize: 11, fontWeight: '700', color: b.color }}>
                        {b.value}%
                      </Text>
                    </View>
                    <ProgressBar value={b.value} color={b.color} />
                  </View>
                ))}

                <TouchableOpacity
                  style={styles.closeBtn}
                  onPress={() => setSelected(null)}
                >
                  <Text style={styles.closeBtnText}>Fermer</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 30 },

  screenHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    fontFamily: 'monospace',
  },
  addBtn: {
    backgroundColor: colors.greenLight,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  addBtnText: { fontSize: 12, color: colors.green, fontWeight: '700' },

  cowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  rowBorder: { borderBottomWidth: 0.5, borderBottomColor: '#f0ede6' },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cowInfo: { flex: 1 },
  cowName: { fontSize: 14, fontWeight: '700', color: colors.text },
  cowId: { fontSize: 11, color: colors.grayMid, fontWeight: '400' },
  cowMeta: { fontSize: 11, color: colors.grayMid, marginTop: 2 },
  cowMetric: { alignItems: 'flex-end', gap: 4 },
  metricVal: { fontFamily: 'monospace', fontSize: 13, fontWeight: '700' },
  metricUnit: { fontSize: 10, color: colors.grayMid },
  moreText: { fontSize: 11, color: colors.grayMid },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingTop: 12,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  modalTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  modalId: { fontSize: 14, color: colors.grayMid, fontWeight: '400' },
  modalBreed: { fontSize: 12, color: colors.grayMid, marginTop: 2 },

  vitalsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  vitalCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.bg,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: colors.border,
  },
  vitalVal: { fontSize: 24, fontWeight: '700', fontFamily: 'monospace' },
  vitalLbl: { fontSize: 10, color: colors.grayMid, marginTop: 3 },

  detailSection: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.gray,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 10,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: { fontSize: 11, color: colors.grayMid },

  closeBtn: {
    marginTop: 16,
    backgroundColor: colors.grayLight,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  closeBtnText: { fontSize: 14, fontWeight: '700', color: colors.gray },
});
