import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Platform,
  Linking,
} from 'react-native';
import { COLORS, FONTS, MAX_WIDTH, RADIUS, useResponsive } from '../theme';
import { BrandMark } from './Icons';
import { SectionKey } from './Navbar';

interface FooterSectionProps {
  onNavigate: (section: SectionKey) => void;
  onAnnounce: (msg: string) => void;
}

export function FooterSection({ onNavigate, onAnnounce }: FooterSectionProps) {
  const { isMobile, isDesktop, containerPadding } = useResponsive();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = () => {
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!valid) {
      const msg = 'Masukkan alamat email yang valid, misalnya nama@contoh.id.';
      setStatus('error');
      setFeedback(msg);
      onAnnounce(msg);
      return;
    }

    const msg = `Alamat ${trimmed} tercatat untuk kabar rilis batch produksi berikutnya.`;
    setStatus('success');
    setFeedback(msg);
    setEmail('');
    onAnnounce(msg);
  };

  return (
    <View
      role={Platform.OS === 'web' ? 'contentinfo' : undefined}
      style={[
        styles.footer,
        {
          paddingTop: isMobile ? 44 : 60,
          paddingBottom: isMobile ? 32 : 40,
          paddingHorizontal: containerPadding,
        },
      ]}
    >
      <View style={styles.inner}>
        <View
          style={[
            styles.grid,
            {
              flexDirection: isDesktop ? 'row' : 'column',
              gap: isDesktop ? 48 : 32,
            },
          ]}
        >
          {/* Zone 1: Brand & Workshop */}
          <View style={isDesktop ? { flex: 4 } : null}>
            <Pressable
              onPress={() => onNavigate('top')}
              accessibilityRole="link"
              accessibilityLabel="Kembali ke atas halaman GRIDLAB"
              style={styles.brandRow}
            >
              <BrandMark />
              <Text style={styles.brandText}>GRIDLAB</Text>
            </Pressable>

            <Text style={styles.address}>
              Studio &amp; Gudang: Jl. Kemang Timur No. 42, Jakarta Selatan 12730.
            </Text>

            <Pressable
              onPress={() => Linking.openURL('mailto:halo@gridlab.id')}
              accessibilityRole="link"
              style={({ hovered }) => [
                styles.emailLink,
                hovered && styles.emailLinkHover,
              ]}
            >
              <Text style={styles.emailLinkText}>halo@gridlab.id</Text>
            </Pressable>
          </View>

          {/* Zone 2: Direct Navigation */}
          <View style={isDesktop ? { flex: 3 } : null}>
            <Text style={styles.heading}>Navigasi</Text>
            <View style={styles.linkCol}>
              {[
                { key: 'katalog' as SectionKey, label: 'Katalog Produk' },
                { key: 'bundle' as SectionKey, label: 'Bundle Setup' },
                { key: 'material' as SectionKey, label: 'Spesifikasi Material' },
                { key: 'tentang' as SectionKey, label: 'Pengiriman & Garansi' },
              ].map((item) => (
                <Pressable
                  key={item.key}
                  onPress={() => onNavigate(item.key)}
                  accessibilityRole="link"
                  style={({ hovered }) => [
                    styles.footerLink,
                    hovered && styles.footerLinkHover,
                  ]}
                >
                  {({ hovered }) => (
                    <Text
                      style={[
                        styles.footerLinkText,
                        hovered && styles.footerLinkTextHover,
                      ]}
                    >
                      {item.label}
                    </Text>
                  )}
                </Pressable>
              ))}
            </View>
          </View>

          {/* Zone 3: Minimalist 1-Line Newsletter */}
          <View style={isDesktop ? { flex: 5 } : null}>
            <Text style={styles.heading}>Kabar Rilis Produk</Text>
            <Text style={styles.newsletterDesc}>
              Jadwal batch produksi baru dan revisi spesifikasi, maksimal dua email per bulan.
            </Text>

            <Text nativeID="newsletter-email-label" style={styles.inputLabel}>
              Alamat email Anda
            </Text>

            <View style={[styles.formRow, isMobile && styles.formRowMobile]}>
              <TextInput
                value={email}
                onChangeText={(val) => {
                  setEmail(val);
                  if (status !== 'idle') {
                    setStatus('idle');
                    setFeedback('');
                  }
                }}
                onSubmitEditing={handleSubmit}
                placeholder="nama@contoh.id"
                placeholderTextColor={COLORS.muted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="send"
                accessibilityLabel="Alamat email untuk newsletter"
                accessibilityLabelledBy="newsletter-email-label"
                style={[
                  styles.input,
                  status === 'error' && styles.inputError,
                ]}
              />

              <Pressable
                onPress={handleSubmit}
                accessibilityRole="button"
                accessibilityLabel="Daftar kabar rilis produk"
                style={({ hovered, pressed }) => [
                  styles.submitBtn,
                  isMobile && styles.submitBtnFull,
                  hovered && styles.submitBtnHover,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.submitBtnText}>Daftar</Text>
              </Pressable>
            </View>

            {feedback.length > 0 && (
              <View
                style={[
                  styles.feedbackRow,
                  status === 'error' ? styles.feedbackError : styles.feedbackSuccess,
                ]}
                accessibilityLiveRegion="polite"
              >
                <Text style={styles.feedbackPrefix}>
                  {status === 'error' ? 'PERIKSA INPUT:' : 'TERCATAT:'}
                </Text>
                <Text style={styles.feedbackText}>{feedback}</Text>
              </View>
            )}
          </View>
        </View>

        <View style={[styles.bottomBar, isMobile && styles.bottomBarMobile]}>
          <Text style={styles.copyright}>
            2026 GRIDLAB Indonesia. Prototipe katalog desk setup.
          </Text>
          <Pressable
            onPress={() => onNavigate('top')}
            accessibilityRole="link"
            style={({ hovered }) => [styles.topLink, hovered && styles.topLinkHover]}
          >
            <Text style={styles.topLinkText}>Kembali ke atas</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: '100%',
    backgroundColor: COLORS.white,
  },
  inner: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
  },
  grid: {
    paddingBottom: 36,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 44,
    alignSelf: 'flex-start',
  },
  brandText: {
    fontFamily: FONTS.sansBold,
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 1.4,
    color: COLORS.ink,
  },
  address: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.muted,
    marginTop: 8,
    maxWidth: 300,
  },
  emailLink: {
    marginTop: 8,
    minHeight: 44,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  emailLinkHover: {
    opacity: 0.72,
  },
  emailLinkText: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 13,
    color: COLORS.blue,
    textDecorationLine: 'underline',
  },
  heading: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 12,
    color: COLORS.ink,
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  linkCol: {
    gap: 2,
  },
  footerLink: {
    minHeight: 44,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    paddingRight: 12,
  },
  footerLinkHover: {
    opacity: 0.78,
  },
  footerLinkText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    color: COLORS.muted,
  },
  footerLinkTextHover: {
    color: COLORS.ink,
    textDecorationLine: 'underline',
  },
  newsletterDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.muted,
    marginBottom: 14,
  },
  inputLabel: {
    fontFamily: FONTS.sansMedium,
    fontWeight: '500',
    fontSize: 13,
    color: COLORS.ink,
    marginBottom: 6,
  },
  formRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'stretch',
  },
  formRowMobile: {
    flexDirection: 'column',
  },
  input: {
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: COLORS.muted,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.white,
    fontFamily: FONTS.sansRegular,
    fontSize: 14,
    color: COLORS.ink,
  },
  inputError: {
    borderColor: COLORS.ink,
    backgroundColor: COLORS.surface,
  },
  submitBtn: {
    minHeight: 46,
    paddingHorizontal: 22,
    borderRadius: RADIUS.control,
    backgroundColor: COLORS.blue,
    borderWidth: 1.5,
    borderColor: COLORS.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnFull: {
    width: '100%',
  },
  submitBtnHover: {
    backgroundColor: COLORS.ink,
    borderColor: COLORS.ink,
  },
  submitBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontWeight: '600',
    fontSize: 14,
    color: COLORS.white,
  },
  pressed: {
    opacity: 0.85,
  },
  feedbackRow: {
    marginTop: 10,
    padding: 10,
    borderRadius: RADIUS.control,
    borderWidth: 1,
    gap: 3,
  },
  feedbackError: {
    borderColor: COLORS.ink,
    backgroundColor: COLORS.surface,
  },
  feedbackSuccess: {
    borderColor: COLORS.blue,
    backgroundColor: COLORS.surface,
  },
  feedbackPrefix: {
    fontFamily: FONTS.monoSemiBold,
    fontWeight: '600',
    fontSize: 11,
    color: COLORS.ink,
  },
  feedbackText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.ink,
  },
  bottomBar: {
    paddingTop: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  bottomBarMobile: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  copyright: {
    fontFamily: FONTS.monoRegular,
    fontSize: 12,
    color: COLORS.muted,
  },
  topLink: {
    minHeight: 44,
    justifyContent: 'center',
  },
  topLinkHover: {
    opacity: 0.72,
  },
  topLinkText: {
    fontFamily: FONTS.monoMedium,
    fontWeight: '500',
    fontSize: 12,
    color: COLORS.ink,
    textDecorationLine: 'underline',
  },
});
