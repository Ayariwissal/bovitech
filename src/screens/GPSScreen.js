import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { colors } from '../theme/colors';
import { Badge, Card, SectionTitle } from '../components/UIComponents';

// Positions GPS simulées (x%, y% sur la carte)
const cowPositions = [
  { id: '03', x: '25%', y: '30%', status: 'in', name: 'Mariam' },
  { id: '05', x: '37%', y: '42%', status: 'in', name: 'Samira' },
  { id: '09', x: '30%', y: '55%', status: 'in', name: 'Hajar' },
  { id: '12', x: '50%', y: '38%', status: 'in', name: 'Nour' },
  { id: '02', x: '58%', y: '25%', status: 'in', name: 'Leila' },
  { id: '14', x: '62%', y: '50%', status: 'in', name: 'Sara' },
  { id: '01', x: '20%', y: '65%', status: 'in', name: 'Amina' },
  { id: '08', x: '43%', y: '65%', status: 'in', name: 'Rima' },
  { id: '07', x: '88%', y: '18%', status: 'out', name: 'Fatima' },
];

export default function GPSScreen() {
  const [selectedCow, setSelectedCow] = useState(null);

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <View style={styles.screenHeader}>
        <Text style={styles.screenTitle}>Localisation GPS</Text>
        <Badge type="ok" label="24 colliers" />
      </View>

      {/* ── Map ── */}
      <Card style={{ padding: 10 }}>
        <View style={styles.mapContainer}>
          {/* Fond de carte */}
          <View style={styles.mapBg}>
            {/* Zone de pâturage */}
            <View style={styles.pastureZone}>
              <Text style={styles.pastureLabel}>Pâturage Nord</Text>
            </View>
            {/* Zone de repos */}
            <View style={styles.restZone}>
              <Text style={styles.restLabel}>Zone repos</Text>
            </View>
            {/* Clôture (zone sécurisée) */}
            <View style={styles.fence} />

            {/* Points GPS des vaches */}
            {cowPositions.map((cow) => (
              <TouchableOpacity
                key={cow.id}
                style={[
                  styles.cowDot,
                  {
                    left: cow.x,
                    top: cow.y,
                    backgroundColor:
                      cow.status === 'in' ? colors.tealMid : colors.red,
                  },
                ]}
                onPress={() => setSelectedCow(cow.id === selectedCow ? null : cow)}
              >
                {cow.status === 'out' && (
                  <View style={styles.pulseDot} />
                )}
              </TouchableOpacity>
            ))}

            {/* Label Fatima hors zone */}
            <View style={styles.outLabel}>
              <Text style={styles.outLabelText}>Fatima #07</Text>
              <Text style={styles.outLabelSub}>HORS ZONE</Text>
            </View>
          </View>

          {/* Légende */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.tealMid }]} />
              <Text style={styles.legendText}>Dans la zone (23)</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: colors.red }]} />
              <Text style={styles.legendText}>Hors zone (1)</Text>
            </View>
          </View>
        </View>
      </Card>

      {/* ── Alerte Hors Zone ── */}
      <SectionTitle>Alerte active</SectionTitle>
      <Card>
        <View style={styles.alertHeader}>
          <Text style={styles.alertTitle}>⚠️ Alerte — Fatima #07</Text>
          <Badge type="danger" label="Hors zone" />
        </View>
        <Text style={styles.alertDesc}>
          Dernière position : Zone nord-est, 290m de la clôture. Sortie détectée
          à 09:28. Route de récupération suggérée via chemin principal.
        </Text>
        <TouchableOpacity style={styles.recoverBtn}>
          <Text style={styles.recoverBtnText}>
            Voir l'itinéraire de récupération →
          </Text>
        </TouchableOpacity>
      </Card>

      {/* ── Zone Settings ── */}
      <SectionTitle>Zones sécurisées</SectionTitle>
      <Card>
        {[
          { name: 'Zone principale', area: '4.2 ha', status: 'ok', count: '18 vaches' },
          { name: 'Pâturage Nord', area: '2.8 ha', status: 'ok', count: '5 vaches' },
          { name: 'Zone repos', area: '0.5 ha', status: 'ok', count: '0 vaches' },
        ].map((zone, i) => (
          <View
            key={zone.name}
            style={[
              styles.zoneRow,
              i < 2 && { borderBottomWidth: 0.5, borderBottomColor: '#f0ede6' },
            ]}
          >
            <View style={styles.zoneIcon}>
              <Text style={{ fontSize: 16 }}>📍</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.zoneName}>{zone.name}</Text>
              <Text style={styles.zoneMeta}>{zone.area} · {zone.count}</Text>
            </View>
            <Badge type={zone.status} label="Active" />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    fontFamily: 'monospace',
  },

  // Map
  mapContainer: {},
  mapBg: {
    height: 200,
    backgroundColor: '#d4e8c2',
    borderRadius: 12,
    position: 'relative',
    overflow: 'hidden',
    marginBottom: 10,
  },
  fence: {
    position: 'absolute',
    top: 8,
    left: 8,
    right: 8,
    bottom: 8,
    borderWidth: 1.5,
    borderColor: colors.green,
    borderStyle: 'dashed',
    borderRadius: 8,
  },
  pastureZone: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 110,
    height: 90,
    backgroundColor: 'rgba(99,153,34,0.25)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pastureLabel: {
    fontSize: 9,
    color: colors.green,
    fontWeight: '700',
    textAlign: 'center',
  },
  restZone: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    width: 80,
    height: 48,
    backgroundColor: 'rgba(99,153,34,0.2)',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  restLabel: { fontSize: 9, color: colors.green, fontWeight: '600' },

  cowDot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ translateX: -7 }, { translateY: -7 }],
  },
  pulseDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.red,
    opacity: 0.5,
    position: 'absolute',
  },
  outLabel: {
    position: 'absolute',
    top: 8,
    right: 16,
    alignItems: 'center',
  },
  outLabelText: {
    fontSize: 8,
    color: colors.red,
    fontWeight: '700',
    backgroundColor: 'rgba(255,255,255,0.8)',
    paddingHorizontal: 4,
    borderRadius: 3,
  },
  outLabelSub: {
    fontSize: 7,
    color: colors.red,
    fontWeight: '700',
    marginTop: 2,
  },

  legend: {
    flexDirection: 'row',
    gap: 16,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 11, color: colors.gray },

  // Alert card
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  alertTitle: { fontSize: 14, fontWeight: '700', color: colors.text },
  alertDesc: { fontSize: 12, color: colors.gray, lineHeight: 18 },
  recoverBtn: {
    marginTop: 12,
    backgroundColor: colors.redLight,
    borderRadius: 10,
    padding: 11,
    alignItems: 'center',
  },
  recoverBtnText: { fontSize: 12, fontWeight: '700', color: colors.red },

  // Zones
  zoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 10,
  },
  zoneIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.greenLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoneName: { fontSize: 13, fontWeight: '600', color: colors.text },
  zoneMeta: { fontSize: 11, color: colors.grayMid, marginTop: 1 },
});
