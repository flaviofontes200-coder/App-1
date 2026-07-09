import React, { useState } from "react";
import { Alert, Switch, Text, View } from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { useTheme } from "@/theme";

function SettingRow({ label, value, onValueChange }: { label: string; value: boolean; onValueChange: (v: boolean) => void }) {
  const { colors, spacing, typography } = useTheme();
  return (
    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: spacing.sm }}>
      <Text style={[typography.body, { color: colors.text }]}>{label}</Text>
      <Switch value={value} onValueChange={onValueChange} trackColor={{ true: colors.primary }} />
    </View>
  );
}

export function SettingsScreen() {
  const { colors, typography } = useTheme();
  const [weeklyReminder, setWeeklyReminder] = useState(true);
  const [promoAlerts, setPromoAlerts] = useState(true);

  return (
    <ScreenContainer>
      <Text style={[typography.display, { color: colors.text }]}>Definições</Text>

      <Card>
        <SettingRow label="Lembrete semanal de planeamento" value={weeklyReminder} onValueChange={setWeeklyReminder} />
        <SettingRow label="Alertas de promoções" value={promoAlerts} onValueChange={setPromoAlerts} />
      </Card>

      <Card>
        <Text style={[typography.body, { color: colors.textMuted }]}>
          O modo escuro segue automaticamente as definições do teu telemóvel.
        </Text>
      </Card>

      <Button label="Política de privacidade" variant="ghost" onPress={() => {}} />
      <Button label="Termos e condições" variant="ghost" onPress={() => {}} />
      <Button
        label="Apagar conta"
        variant="ghost"
        onPress={() =>
          Alert.alert("Apagar conta", "Esta ação remove permanentemente os teus dados. Não pode ser desfeita.", [
            { text: "Cancelar", style: "cancel" },
            { text: "Apagar conta", style: "destructive", onPress: () => {} },
          ])
        }
      />
    </ScreenContainer>
  );
}
