import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Pill } from '../../components/Pill';
import { Avatar } from '../../components/Avatar';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { ImgBox } from '../../components/ImgBox';
import { Picker, Input, Textarea } from '../../components/Form';
import { T, palette } from '../../theme/tokens';

const photos = [
  'https://images.unsplash.com/photo-1541971297-44ad96a9d04e?w=300&q=60',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=300&q=60',
  'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=300&q=60',
  'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=300&q=60',
  null,
  null,
];

export default function MilestoneUpdate() {
  return (
    <Screen>
      <PageHeader title="Construction update" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Eyebrow>Lekki Waterfront · Milestone 4</Eyebrow>
        <Display size={24} style={{ marginTop: 4 }}>
          Superstructure · floors 1–8
        </Display>

        <View style={{ marginTop: 18, gap: 14 }}>
          <Picker label="Status" value="In progress · 60% complete" />
          <Input label="Date of update" value="22 May 2026" mono />
          <Textarea
            label="Note for investors"
            value="Currently casting floor 6. Floor 5 reinforcement steel inspected and approved by structural engineer."
            chars="148 / 500"
          />
        </View>

        <Eyebrow style={{ marginTop: 22 }}>Photo evidence (≥ 4 photos)</Eyebrow>
        <View style={{ marginTop: 12, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {photos.map((src, i) => (
            <View key={i} style={{ width: '31.5%', position: 'relative' }}>
              {src ? (
                <>
                  <ImgBox src={src} h={86} r={10} />
                  <View
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      width: 18,
                      height: 18,
                      borderRadius: 999,
                      backgroundColor: T.success,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icons.check size={11} color="#fff" stroke={3} />
                  </View>
                </>
              ) : (
                <View
                  style={{
                    height: 86,
                    borderRadius: 10,
                    borderWidth: 1.5,
                    borderColor: T.hairline,
                    borderStyle: 'dashed',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icons.plus size={20} color={T.ink50} />
                </View>
              )}
            </View>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 22 }}>Engineer's sign-off</Eyebrow>
        <Card pad={14} style={{ marginTop: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Avatar name="K B" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 13 }}>Eng. Kunle Bello, COREN</Text>
              <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>Site engineer · COREN R-184772</Text>
            </View>
            <Pill tone="success">Signed</Pill>
          </View>
        </Card>

        <Card pad={14} style={{ marginTop: 14, backgroundColor: palette.p50, borderColor: 'transparent' }}>
          <Text style={{ fontSize: 12, color: T.ink70, lineHeight: 18 }}>
            <Text style={{ color: palette.p700, fontWeight: '700' }}>Triggers escrow release: ₦3.05B (25%)</Text>
            {'\n'}On verification by BricVest QS team (typically 24–48h after submission).
          </Text>
        </Card>

        <Btn style={{ marginTop: 22 }}>Submit milestone for verification</Btn>
      </View>
    </Screen>
  );
}
