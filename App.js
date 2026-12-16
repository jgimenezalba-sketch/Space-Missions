
import React, { useEffect, useMemo, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  ImageBackground,
  StyleSheet,
  useWindowDimensions,
  Platform,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { supabase } from "./supabase";
import { theme } from "./theme";

const imageByMission = {
  "sputnik-1": "https://images-assets.nasa.gov/image/PIA12004/PIA12004~orig.jpg",
  "apollo-11": "https://images-assets.nasa.gov/image/6900764/6900764~orig.jpg",
  "voyager-1": "https://images-assets.nasa.gov/image/PIA17046/PIA17046~orig.jpg",
  jwst: "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001891/GSFC_20171208_Archive_e001891~orig.jpg",
  perseverance: "https://images-assets.nasa.gov/image/PIA23764/PIA23764~orig.jpg",
};

const dateLabel = (iso) => {
  if (!iso) return "Date unavailable";

  return new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }
  );
};

const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Not available";
  }
  return String(value);
};

function Tag({ children, tone = "blue" }) {
  const color =
    tone === "green"
      ? theme.green
      : tone === "muted"
      ? theme.muted
      : theme.blue;

  return (
    <View
      style={[
        styles.tag,
        {
          borderColor: `${color}66`,
          backgroundColor: `${color}15`,
        },
      ]}
    >
      <Text style={[styles.tagText, { color }]}>{children}</Text>
    </View>
  );
}

function MissionCard({ mission, onPress, wide }) {
  const image = mission.image || imageByMission[mission.id];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        wide && styles.cardWide,
        pressed && { opacity: 0.82 },
      ]}
    >
      <ImageBackground
        source={{ uri: image }}
        style={styles.cardImage}
        imageStyle={styles.cardImageInner}
      >
        <View style={styles.imageShade} />

        <View style={styles.cardTop}>
          <Tag>{mission.category}</Tag>
          <Tag
            tone={mission.status === "Completed" ? "muted" : "green"}
          >
            {mission.status}
          </Tag>
        </View>

        <View style={styles.cardImageText}>
          <Text style={styles.cardDate}>
            {dateLabel(mission.date)}
          </Text>
          <Text style={styles.cardTitle}>{mission.name}</Text>
          <Text style={styles.cardAgency}>{mission.agency}</Text>
        </View>
      </ImageBackground>

      <View style={styles.cardBody}>
        <Text style={styles.cardSummary}>{mission.summary}</Text>

        <View style={styles.cardFooter}>
          <Text style={styles.cardMeta}>
            {mission.launcher} · {mission.destination}
          </Text>
          <Text style={styles.arrow}>↗</Text>
        </View>
      </View>
    </Pressable>
  );
}

function Detail({ mission, onBack }) {
  const [tab, setTab] = useState("Overview");

  const tabs = [
    "Overview",
    "Launch vehicle",
    "Payload",
    "Flight profile",
  ];

  const vehicle = mission.vehicle || {};
  const payloads = mission.payloads || [];
  const profile = mission.profile || [];
  const objectives = mission.objectives || [];

  const rows =
    tab === "Launch vehicle"
      ? [
          ["Manufacturer", vehicle.manufacturer],
          ["Vehicle type", vehicle.vehicleType],
          ["Configuration", vehicle.stages],
          ["Height", vehicle.height],
          ["Propulsion", vehicle.propulsion],
          ["Engineering notes", vehicle.notes],
        ]
      : tab === "Payload"
      ? []
      : [
          ["Agency / operator", mission.agency],
          ["Launch date", dateLabel(mission.date)],
          ["Launch site", mission.launchSite],
          ["Destination", mission.destination],
          ["Launcher", mission.launcher],
          ["Mission status", mission.status],
        ];

  return (
    <View style={styles.detailWrap}>
      <Pressable onPress={onBack} style={styles.back}>
        <Text style={styles.backText}>← All missions</Text>
      </Pressable>

      <ImageBackground
        source={{
          uri: mission.image || imageByMission[mission.id],
        }}
        style={styles.hero}
        imageStyle={styles.heroImage}
      >
        <View style={styles.heroShade} />

        <View style={styles.heroContent}>
          <Tag tone="green">{mission.status}</Tag>
          <Text style={styles.heroTitle}>{mission.name}</Text>
          <Text style={styles.heroSub}>
            {mission.agency} · {dateLabel(mission.date)}
          </Text>
        </View>
      </ImageBackground>

      <Text style={styles.sectionEyebrow}>MISSION DOSSIER</Text>
      <Text style={styles.detailSummary}>{mission.summary}</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabs}
      >
        {tabs.map((t) => (
          <Pressable
            key={t}
            onPress={() => setTab(t)}
            style={[
              styles.tab,
              tab === t && styles.tabActive,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                tab === t && styles.tabTextActive,
              ]}
            >
              {t}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {tab === "Flight profile" ? (
        <View style={styles.infoPanel}>
          {profile.length === 0 ? (
            <Text style={styles.infoValue}>
              No flight events available.
            </Text>
          ) : (
            profile.map((step, i) => (
              <View key={`${step.name}-${i}`} style={styles.timelineRow}>
                <View style={styles.timelineNumber}>
                  <Text style={styles.timelineNumberText}>
                    {String(i + 1).padStart(2, "0")}
                  </Text>
                </View>

                <View style={styles.timelineTextWrap}>
                  <Text style={styles.timelineText}>
                    {step.name}
                  </Text>
                  {step.description ? (
                    <Text style={styles.timelineDescription}>
                      {step.description}
                    </Text>
                  ) : null}
                </View>
              </View>
            ))
          )}
        </View>
      ) : tab === "Payload" ? (
        <View style={styles.infoPanel}>
          {payloads.length === 0 ? (
            <Text style={styles.infoValue}>
              No payload information available.
            </Text>
          ) : (
            payloads.map((payload, i) => (
              <View key={`${payload.name}-${i}`} style={styles.payloadBlock}>
                <Text style={styles.payloadTitle}>
                  {payload.name}
                </Text>

                {[
                  ["Manufacturer", payload.manufacturer],
                  ["Mass", payload.mass],
                  ["Type", payload.type],
                  ["Description", payload.description],
                ].map(([label, value]) => (
                  <View key={label} style={styles.infoRow}>
                    <Text style={styles.infoLabel}>{label}</Text>
                    <Text style={styles.infoValue}>
                      {formatValue(value)}
                    </Text>
                  </View>
                ))}
              </View>
            ))
          )}
        </View>
      ) : (
        <View style={styles.infoPanel}>
          {rows.map(([label, value]) => (
            <View key={label} style={styles.infoRow}>
              <Text style={styles.infoLabel}>{label}</Text>
              <Text style={styles.infoValue}>
                {formatValue(value)}
              </Text>
            </View>
          ))}

          {tab === "Overview" && (
            <View style={styles.objectives}>
              <Text style={styles.infoLabel}>
                MISSION OBJECTIVES
              </Text>

              {objectives.length === 0 ? (
                <Text style={styles.infoValue}>
                  No objectives available.
                </Text>
              ) : (
                objectives.map((objective, i) => (
                  <Text key={i} style={styles.objective}>
                    • {objective}
                  </Text>
                ))
              )}
            </View>
          )}
        </View>
      )}

      <Text style={styles.sourceNote}>
        Mission data retrieved from the Space Missions database.
        Technical information may be updated as sources are verified.
      </Text>
    </View>
  );
}

export default function App() {
  const [missions, setMissions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  console.log("SPACE MISSIONS APP STARTED");
  const [error, setError] = useState(null);

  const { width } = useWindowDimensions();
  const wide = width >= 900;

  useEffect(() => {
    let active = true;

    async function loadMissions() {
      setLoading(true);
      setError(null);

      try {
        const [
          missionsResult,
          agenciesResult,
          vehiclesResult,
          payloadsResult,
          objectivesResult,
          eventsResult,
        ] = await Promise.all([
          supabase.from("Missions").select("*").order("launch_date"),
          supabase.from("Agencies").select("*"),
          supabase.from("Launch Vehicles").select("*"),
          supabase.from("Mission Payloads").select("*"),
          supabase
            .from("Mission Objectives")
            .select("*")
            .order("sequence_number"),
          supabase
            .from("Mission Events")
            .select("*")
            .order("sequence_number"),
        ]);

        const results = [
          missionsResult,
          agenciesResult,
          vehiclesResult,
          payloadsResult,
          objectivesResult,
          eventsResult,
        ];

        const failed = results.find((result) => result.error);

        if (failed) {
          throw failed.error;
        }

        const agencies = agenciesResult.data || [];
        const vehicles = vehiclesResult.data || [];
        const payloads = payloadsResult.data || [];
        const objectives = objectivesResult.data || [];
        const events = eventsResult.data || [];

        const mappedMissions = (missionsResult.data || []).map((m) => {
          const agency = agencies.find((a) => a.id === m.agency_id);
          const vehicle = vehicles.find(
            (v) => v.id === m.launch_vehicle_id
          );

          const missionPayloads = payloads
            .filter((p) => p.mission_id === m.id)
            .map((p) => ({
              name: p.name,
              manufacturer: p.manufacturer,
              mass: p.mass_description,
              type: p.payload_type,
              description: p.description,
            }));

          const missionObjectives = objectives
            .filter((o) => o.mission_id === m.id)
            .map((o) => o.objective);

          const missionEvents = events
            .filter((e) => e.mission_id === m.id)
            .map((e) => ({
              name: e.event_name,
              description: e.description,
              type: e.event_type,
            }));

          return {
            id: m.slug || String(m.id),
            name: m.name,
            agency: agency?.name || "Unknown agency",
            date: m.launch_date,
            status: m.status || "Unknown",
            category: m.mission_type || "Mission",
            destination: m.destination || "Unknown",
            launchSite: m.launch_site || "Unknown",
            launcher: m.launcher || vehicle?.name || "Unknown",
            summary: m.summary || "",
            image: m.image_url || null,

            vehicle: {
              manufacturer: vehicle?.manufacturer,
              vehicleType: vehicle?.vehicle_type,
              stages: vehicle?.stages_description,
              height: vehicle?.height_m
                ? `${vehicle.height_m} m`
                : null,
              propulsion: vehicle?.propulsion,
              notes: vehicle?.engineering_notes,
            },

            payloads: missionPayloads,
            objectives: missionObjectives,
            profile: missionEvents,
          };
        });

        if (active) {
          setMissions(mappedMissions);
        }
      } catch (err) {
        console.error("Supabase loading error:", err);

        if (active) {
          setError(
            err.message ||
              "Could not connect to the mission database."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadMissions();

    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(
    () =>
      missions
        .filter(
          (m) =>
            filter === "All" ||
            m.category.toLowerCase().includes(filter.toLowerCase())
        )
        .filter((m) =>
          `${m.name} ${m.agency} ${m.launcher} ${m.destination}`
            .toLowerCase()
            .includes(query.toLowerCase())
        )
        .sort((a, b) => a.date.localeCompare(b.date)),
    [missions, query, filter]
  );

  const chosen = missions.find((m) => m.id === selected);

  return (
    <SafeAreaView style={styles.safe}>
    <Text style={{ color: "white", fontSize: 30, padding: 20 }}>SPACE MISSIONS TEST</Text>
      <StatusBar style="light" />

      <View style={styles.app}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.logoMark}>
              <Text style={styles.logoGlyph}>✦</Text>
            </View>

            <Text style={styles.brand}>
              SPACE <Text style={styles.brandLight}>MISSIONS</Text>
            </Text>
          </View>

          <Text style={styles.headerCaption}>
            EXPLORE BEYOND THE HORIZON
          </Text>
        </View>

        {loading ? (
          <View style={styles.messageWrap}>
            <Text style={styles.messageTitle}>
              Connecting to the mission database...
            </Text>
            <Text style={styles.messageText}>
              Loading space exploration records.
            </Text>
          </View>
        ) : error ? (
          <View style={styles.messageWrap}>
            <Text style={styles.errorTitle}>
              Database connection error
            </Text>
            <Text style={styles.messageText}>{error}</Text>
          </View>
        ) : chosen ? (
          <ScrollView contentContainerStyle={styles.content}>
            <Detail
              mission={chosen}
              onBack={() => setSelected(null)}
            />
          </ScrollView>
        ) : (
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.intro}>
              <Text style={styles.kicker}>
                THE SPACE EXPLORATION ARCHIVE
              </Text>

              <Text style={styles.headline}>
                Explore the{"\n"}
                <Text style={styles.headlineAccent}>universe.</Text>
              </Text>

              <Text style={styles.introText}>
                Discover the missions, vehicles and engineering
                that take us beyond Earth.
              </Text>
            </View>

            <View style={styles.stats}>
              {[
                [String(missions.length).padStart(2, "0"), "MISSIONS"],
                ["1957", "FIRST RECORD"],
                ["∞", "TO EXPLORE"],
              ].map(([n, l]) => (
                <View key={l} style={styles.stat}>
                  <Text style={styles.statNumber}>{n}</Text>
                  <Text style={styles.statLabel}>{l}</Text>
                </View>
              ))}
            </View>

            <View style={styles.listHeader}>
              <View>
                <Text style={styles.sectionEyebrow}>
                  MISSION DATABASE
                </Text>
                <Text style={styles.sectionTitle}>
                  Explore missions
                </Text>
              </View>

              <Tag>{filtered.length} records</Tag>
            </View>

            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search missions, rockets, agencies..."
              placeholderTextColor="#71839C"
              style={styles.search}
            />

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filters}
            >
              {[
                "All",
                "Crewed",
                "Mars rover",
                "Space observatory",
                "Deep-space probe",
                "Satellite",
              ].map((f) => (
                <Pressable
                  key={f}
                  onPress={() => setFilter(f)}
                  style={[
                    styles.filter,
                    filter === f && styles.filterActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === f && styles.filterTextActive,
                    ]}
                  >
                    {f}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <View style={[styles.grid, wide && styles.gridWide]}>
              {filtered.map((m) => (
                <MissionCard
                  key={m.id}
                  mission={m}
                  onPress={() => setSelected(m.id)}
                  wide={wide}
                />
              ))}

              {filtered.length === 0 && (
                <Text style={styles.empty}>
                  No missions match your search.
                </Text>
              )}
            </View>

            <Text style={styles.footer}>
              SPACE MISSIONS · VERSION 0.3 · EXPLORATION DATABASE
            </Text>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.bg },
  app: {
    flex: 1,
    backgroundColor: theme.bg,
    width: "100%",
    maxWidth: 1440,
    alignSelf: "center",
  },
  header: {
    paddingHorizontal: 22,
    paddingTop: Platform.OS === "web" ? 22 : 12,
    paddingBottom: 17,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoMark: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#173451",
    alignItems: "center",
    justifyContent: "center",
  },
  logoGlyph: { color: theme.blue, fontSize: 18 },
  brand: {
    color: theme.text,
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 2,
  },
  brandLight: { color: theme.blue, fontWeight: "400" },
  headerCaption: {
    color: theme.muted,
    fontSize: 9,
    letterSpacing: 2.2,
    marginTop: 7,
    marginLeft: 40,
  },
  content: {
    padding: 22,
    paddingBottom: 50,
    maxWidth: 1120,
    width: "100%",
    alignSelf: "center",
  },
  intro: { paddingTop: 25, paddingBottom: 22 },
  kicker: {
    color: theme.cyan,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: "700",
  },
  headline: {
    color: theme.text,
    fontSize: 48,
    lineHeight: 52,
    fontWeight: "800",
    marginTop: 12,
    letterSpacing: -1.5,
  },
  headlineAccent: { color: theme.blue },
  introText: {
    color: theme.muted,
    fontSize: 14,
    lineHeight: 22,
    maxWidth: 460,
    marginTop: 12,
  },
  stats: {
    flexDirection: "row",
    backgroundColor: theme.panel,
    borderColor: theme.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 15,
    marginBottom: 32,
    justifyContent: "space-between",
  },
  stat: { flex: 1 },
  statNumber: {
    color: theme.text,
    fontSize: 23,
    fontWeight: "700",
  },
  statLabel: {
    color: theme.muted,
    fontSize: 8,
    letterSpacing: 1,
    marginTop: 4,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 14,
  },
  sectionEyebrow: {
    color: theme.cyan,
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: "700",
    marginBottom: 7,
  },
  sectionTitle: {
    color: theme.text,
    fontSize: 23,
    fontWeight: "700",
  },
  search: {
    backgroundColor: theme.panel,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    color: theme.text,
    fontSize: 13,
    marginBottom: 12,
  },
  filters: { gap: 8, paddingBottom: 18 },
  filter: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 30,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  filterActive: {
    backgroundColor: "#173451",
    borderColor: "#4D91C8",
  },
  filterText: { color: theme.muted, fontSize: 11 },
  filterTextActive: { color: theme.text },
  grid: { gap: 17 },
  gridWide: { flexDirection: "row", flexWrap: "wrap" },
  card: {
    backgroundColor: theme.panel,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 17,
    overflow: "hidden",
    width: "100%",
  },
  cardWide: { width: "48.5%" },
  cardImage: {
    height: 210,
    justifyContent: "space-between",
    padding: 13,
    backgroundColor: "#14243B",
  },
  cardImageInner: { resizeMode: "cover" },
  imageShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(3,8,18,0.28)",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardImageText: { gap: 4 },
  cardDate: {
    color: "#D1E6FA",
    fontSize: 10,
    letterSpacing: 1,
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "800",
    textShadowColor: "#000",
    textShadowRadius: 8,
  },
  cardAgency: { color: "#D5E4F3", fontSize: 11 },
  cardBody: { padding: 15 },
  cardSummary: {
    color: "#C0CDDD",
    fontSize: 12,
    lineHeight: 19,
    minHeight: 40,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 14,
  },
  cardMeta: { color: theme.blue, fontSize: 10, flex: 1 },
  arrow: { color: theme.blue, fontSize: 18 },
  tag: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
    alignSelf: "flex-start",
  },
  tagText: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  footer: {
    color: "#657991",
    fontSize: 9,
    letterSpacing: 1.4,
    marginTop: 35,
    textAlign: "center",
  },
  empty: { color: theme.muted, padding: 20 },
  detailWrap: { gap: 14 },
  back: { alignSelf: "flex-start", paddingVertical: 7 },
  backText: { color: theme.blue, fontSize: 12, fontWeight: "600" },
  hero: {
    height: 270,
    justifyContent: "flex-end",
    padding: 20,
    backgroundColor: theme.panel2,
    overflow: "hidden",
    borderRadius: 18,
  },
  heroImage: { borderRadius: 18 },
  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(3,8,18,0.52)",
  },
  heroContent: { gap: 8 },
  heroTitle: { color: "#FFFFFF", fontSize: 34, fontWeight: "800" },
  heroSub: { color: "#D0DDED", fontSize: 12 },
  detailSummary: {
    color: "#D5DFEC",
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 4,
  },
  tabs: { gap: 8, paddingVertical: 8 },
  tab: {
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 24,
    paddingVertical: 9,
    paddingHorizontal: 13,
  },
  tabActive: {
    backgroundColor: "#173451",
    borderColor: "#4D91C8",
  },
  tabText: { color: theme.muted, fontSize: 11 },
  tabTextActive: { color: theme.text },
  infoPanel: {
    backgroundColor: theme.panel,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 16,
    padding: 16,
    gap: 15,
  },
  infoRow: {
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    paddingBottom: 12,
    gap: 5,
  },
  infoLabel: {
    color: theme.blue,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  infoValue: { color: theme.text, fontSize: 13, lineHeight: 20 },
  objectives: { gap: 9, paddingTop: 2 },
  objective: { color: "#D3DEEA", fontSize: 12, lineHeight: 19 },
  timelineRow: {
    flexDirection: "row",
    gap: 13,
    alignItems: "center",
  },
  timelineNumber: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#173451",
    alignItems: "center",
    justifyContent: "center",
  },
  timelineNumberText: {
    color: theme.blue,
    fontSize: 10,
    fontWeight: "800",
  },
  timelineTextWrap: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
    paddingVertical: 10,
    gap: 4,
  },
  timelineText: {
    color: theme.text,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "700",
  },
  timelineDescription: {
    color: theme.muted,
    fontSize: 11,
    lineHeight: 17,
  },
  payloadBlock: { gap: 12 },
  payloadTitle: {
    color: theme.text,
    fontSize: 16,
    fontWeight: "700",
  },
  sourceNote: {
    color: "#71839C",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 4,
  },
  messageWrap: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    gap: 12,
  },
  messageTitle: {
    color: theme.text,
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },
  messageText: {
    color: theme.muted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
  },
  errorTitle: {
    color: "#F08B8B",
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
  },
});
