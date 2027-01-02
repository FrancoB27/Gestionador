import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, layout, spacing, typography } from '@/theme/tokens';

const demoAssignments = [
  { day: 'DOM', date: '18', month: 'ENE', title: 'Reunión general', ministry: 'Recepción', time: '09:30 · Entrada principal' },
  { day: 'MIÉ', date: '21', month: 'ENE', title: 'Encuentro semanal', ministry: 'Sonido', time: '19:00 · Salón principal' },
];

export function HomeScreen() {
  const { width } = useWindowDimensions();
  const isWide = width >= 760;

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.pageContent}>
        <View style={[styles.shell, isWide && styles.wideShell]}>
          {isWide && (
            <View style={styles.sidebar}>
              <Text style={styles.brandMark}>VC</Text>
              <Text style={styles.brand}>Voluntarios</Text>
              <View style={styles.navActive}><Text style={styles.navActiveText}>Resumen</Text></View>
              <Text style={styles.navItem}>Mi cronograma</Text>
              <Text style={styles.navItem}>Ministerios</Text>
              <Text style={styles.demoNote}>Vista de demostración</Text>
            </View>
          )}
          <View style={styles.main}>
            <View style={styles.header}>
              <View>
                <Text style={styles.eyebrow}>ESPACIO PERSONAL</Text>
                <Text style={styles.title}>Hola, Alex</Text>
              </View>
              {!isWide && <Text style={styles.avatar}>A</Text>}
              {isWide && <View style={styles.profile}><Text style={styles.avatar}>A</Text><Text style={styles.profileName}>Alex Rivera</Text></View>}
            </View>
            <View style={styles.intro}>
              <Text style={styles.introTitle}>Tus próximos servicios</Text>
              <Text style={styles.introBody}>Una mirada clara a lo que viene esta semana.</Text>
            </View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Próximos compromisos</Text>
              <Text style={styles.demoBadge}>DATOS DE EJEMPLO</Text>
            </View>
            <View style={[styles.cards, isWide && styles.cardsWide]}>
              {demoAssignments.map((item) => (
                <View key={`${item.date}-${item.title}`} style={styles.card}>
                  <View style={styles.dateBlock}><Text style={styles.dateDay}>{item.day}</Text><Text style={styles.dateNumber}>{item.date}</Text><Text style={styles.dateMonth}>{item.month}</Text></View>
                  <View style={styles.cardBody}>
                    <Text style={styles.eventTitle}>{item.title}</Text>
                    <Text style={styles.eventMeta}>{item.time}</Text>
                    <View style={styles.ministryPill}><Text style={styles.ministryText}>{item.ministry}</Text></View>
                  </View>
                  <Text style={styles.chevron}>›</Text>
                </View>
              ))}
            </View>
            <View style={styles.infoPanel}>
              <Text style={styles.infoHeading}>Tu disponibilidad</Text>
              <Text style={styles.infoText}>Cuando esté habilitada, podrás compartir los días en los que puedes servir desde aquí.</Text>
              <Text style={styles.infoLink}>Función de demostración · Próximamente</Text>
            </View>
            <Text style={styles.footer}>Esta pantalla muestra contenido ficticio. Todavía no representa cronogramas reales.</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page },
  pageContent: { flexGrow: 1 },
  shell: { flex: 1, width: '100%', maxWidth: layout.contentMaxWidth, alignSelf: 'center' },
  wideShell: { flexDirection: 'row', minHeight: '100%' },
  sidebar: { width: layout.sidebarWidth, backgroundColor: colors.surface, borderRightWidth: 1, borderRightColor: colors.border, padding: spacing.lg, paddingTop: spacing.xl },
  brandMark: { width: 36, height: 36, lineHeight: 36, textAlign: 'center', borderRadius: 10, overflow: 'hidden', backgroundColor: colors.accent, color: '#fff', fontWeight: '700' },
  brand: { color: colors.ink, fontWeight: '700', marginTop: spacing.sm, marginBottom: spacing.xl },
  navActive: { backgroundColor: colors.accentSoft, borderRadius: 8, paddingVertical: 11, paddingHorizontal: 12 },
  navActiveText: { color: colors.accent, fontWeight: '600' },
  navItem: { color: colors.muted, paddingVertical: 12, paddingHorizontal: 12 },
  demoNote: { color: colors.muted, fontSize: typography.caption, marginTop: 'auto', paddingTop: spacing.xl },
  main: { flex: 1, padding: spacing.md, paddingTop: spacing.xl },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.xl },
  eyebrow: { color: colors.muted, fontSize: 11, fontWeight: '700', letterSpacing: 1.1, marginBottom: 5 },
  title: { color: colors.ink, fontSize: typography.title, fontWeight: '700' },
  avatar: { width: 40, height: 40, lineHeight: 40, textAlign: 'center', overflow: 'hidden', borderRadius: 20, backgroundColor: colors.accentSoft, color: colors.accent, fontWeight: '700' },
  profile: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  profileName: { color: colors.ink, fontWeight: '600' },
  intro: { backgroundColor: colors.accent, borderRadius: 14, padding: spacing.lg, marginBottom: spacing.xl },
  introTitle: { color: '#FFFFFF', fontSize: typography.heading, fontWeight: '700', marginBottom: spacing.xs },
  introBody: { color: '#E2ECE5', fontSize: typography.body },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm, marginBottom: spacing.md },
  sectionTitle: { color: colors.ink, fontSize: typography.heading, fontWeight: '700' },
  demoBadge: { color: colors.warning, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  cards: { gap: spacing.sm },
  cardsWide: { flexDirection: 'row', alignItems: 'stretch' },
  card: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: spacing.md, gap: spacing.md },
  dateBlock: { width: 42, alignItems: 'center' },
  dateDay: { color: colors.muted, fontSize: 10, fontWeight: '700' },
  dateNumber: { color: colors.ink, fontSize: 23, fontWeight: '700', lineHeight: 27 },
  dateMonth: { color: colors.muted, fontSize: 10 },
  cardBody: { flex: 1 },
  eventTitle: { color: colors.ink, fontSize: typography.body, fontWeight: '700', marginBottom: 4 },
  eventMeta: { color: colors.muted, fontSize: typography.caption },
  ministryPill: { alignSelf: 'flex-start', backgroundColor: colors.accentSoft, borderRadius: 20, paddingHorizontal: 9, paddingVertical: 4, marginTop: spacing.sm },
  ministryText: { color: colors.accent, fontSize: 11, fontWeight: '600' },
  chevron: { color: colors.muted, fontSize: 25 },
  infoPanel: { backgroundColor: colors.surface, borderRadius: 12, padding: spacing.md, marginTop: spacing.xl, borderWidth: 1, borderColor: colors.border },
  infoHeading: { color: colors.ink, fontSize: typography.body, fontWeight: '700', marginBottom: spacing.xs },
  infoText: { color: colors.muted, fontSize: typography.caption, lineHeight: 19 },
  infoLink: { color: colors.accent, fontSize: typography.caption, fontWeight: '600', marginTop: spacing.md },
  footer: { color: colors.muted, fontSize: 11, lineHeight: 16, marginTop: spacing.lg, marginBottom: spacing.lg },
});
