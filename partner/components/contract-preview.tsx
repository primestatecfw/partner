"use client"

import { forwardRef, useMemo } from "react"
import { QRCodeSVG } from "qrcode.react"

interface TextSegment {
  id: string
  text: string
  fontFamily: string
  fontSize: number
  color: string
  isBold: boolean
}

interface ContractData {
  firstPartyName: string
  firstPartyId: string
  firstPartyAddress: string
  firstPartyPhone: string
  firstPartyEmail: string
  firstPartyCommercialReg: string
  secondPartyName: string
  secondPartyId: string
  secondPartyAddress: string
  secondPartyPhone: string
  secondPartyEmail: string
  secondPartyCommercialReg: string
  secondPartyImage: string | null
  contractNumber: string
  contractStartDate: string
  contractEndDate: string
  jurisdiction: string
  arbitrationClause: boolean
  confidentialityClause: boolean
  terminationNoticeDays: string
  penaltyClause: string
  forceManjeureClause: boolean
}

interface ContractPreviewProps {
  title: string
  textSegments: TextSegment[]
  signatureData: string | null
  logoImage: string | null
  stampImage: string | null
  identityImage: string | null
  signerName: string
  signerDate: string
  isArabic: boolean
  contractData?: ContractData
  contractHash?: string
  contractType?: string
}

function PrimeStateMiniLogo({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 100 100" style={{ width: `${size}px`, height: `${size}px` }}>
      {/* Crown */}
      <path d="M25 45 L35 25 L45 35 L50 20 L55 35 L65 25 L75 45 L70 48 L30 48 Z" fill="#c9a227" />
      <circle cx="35" cy="25" r="3" fill="#f4d03f" />
      <circle cx="50" cy="20" r="4" fill="#f4d03f" />
      <circle cx="65" cy="25" r="3" fill="#f4d03f" />

      {/* Shield */}
      <path d="M30 48 L30 70 Q30 88 50 95 Q70 88 70 70 L70 48 Z" fill="#4C1D95" stroke="#7c3aed" strokeWidth="1.5" />

      {/* PS */}
      <text x="50" y="78" textAnchor="middle" fill="#d8b4fe" fontSize="18" fontWeight="bold" fontFamily="Arial">
        PS
      </text>
    </svg>
  )
}

const ContractPreview = forwardRef<HTMLDivElement, ContractPreviewProps>(
  (
    {
      title,
      textSegments,
      logoImage,
      stampImage,
      identityImage,
      signerName,
      signerDate,
      isArabic,
      contractData,
      contractHash,
      contractType = "default",
    },
    ref,
  ) => {
    const getThemeColors = () => {
      switch (contractType) {
        case "developer":
          return {
            primary: "#0891b2",
            secondary: "#22d3ee",
            accent: "#06b6d4",
            bg: "#f0fdff",
            headerBg: "linear-gradient(135deg, #0891b2 0%, #0e7490 100%)",
            borderColor: "#22d3ee",
          }
        case "organization":
          return {
            primary: "#b45309",
            secondary: "#f59e0b",
            accent: "#d97706",
            bg: "#fffbeb",
            headerBg: "linear-gradient(135deg, #b45309 0%, #92400e 100%)",
            borderColor: "#fbbf24",
          }
        case "liability":
          return {
            primary: "#dc2626",
            secondary: "#f87171",
            accent: "#ef4444",
            bg: "#fef2f2",
            headerBg: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
            borderColor: "#f87171",
          }
        case "management":
        default:
          return {
            primary: "#4C1D95",
            secondary: "#7c3aed",
            accent: "#a855f7",
            bg: "#faf5ff",
            headerBg: "linear-gradient(135deg, #4C1D95 0%, #5b21b6 100%)",
            borderColor: "#a855f7",
          }
      }
    }

    const colors = getThemeColors()
    const contractWidth = 700
    const contractHeight = 990

    const qrCodeData = useMemo(() => {
      const data = {
        org: "Prime State CFW",
        hash: contractHash || "N/A",
        title: title,
        date: signerDate,
        signer: signerName,
        firstParty: contractData?.firstPartyName || "",
        secondParty: contractData?.secondPartyName || "",
        contractNumber: contractData?.contractNumber || "",
        type: contractType,
      }
      return JSON.stringify(data)
    }, [contractHash, title, signerDate, signerName, contractData, contractType])

    const { baseFontSize, titleFontSize, contentFontSize, spacing } = useMemo(() => {
      const totalTextLength = textSegments.reduce((acc, seg) => acc + seg.text.length, 0)
      const segmentCount = textSegments.length

      let base = 11
      let titleSize = 18
      let contentSize = 10
      let space = 8

      if (totalTextLength > 4000) {
        base = 6
        titleSize = 12
        contentSize = 5
        space = 3
      } else if (totalTextLength > 3000) {
        base = 7
        titleSize = 13
        contentSize = 6
        space = 4
      } else if (totalTextLength > 2000) {
        base = 8
        titleSize = 14
        contentSize = 7
        space = 5
      } else if (totalTextLength > 1500) {
        base = 9
        titleSize = 15
        contentSize = 8
        space = 6
      } else if (totalTextLength > 1000) {
        base = 10
        titleSize = 16
        contentSize = 9
        space = 7
      }

      if (segmentCount > 15) {
        base = Math.max(5, base - 2)
        contentSize = Math.max(4, contentSize - 2)
        space = Math.max(2, space - 2)
      } else if (segmentCount > 10) {
        base = Math.max(6, base - 1)
        contentSize = Math.max(5, contentSize - 1)
        space = Math.max(3, space - 1)
      }

      return { baseFontSize: base, titleFontSize: titleSize, contentFontSize: contentSize, spacing: space }
    }, [textSegments])

    const lineHeight = baseFontSize <= 7 ? 1.2 : baseFontSize <= 9 ? 1.3 : 1.4

    return (
      <div
        ref={ref}
        className="print-container"
        dir={isArabic ? "rtl" : "ltr"}
        style={{
          background: colors.bg,
          color: "#1e1b4b",
          fontSize: `${baseFontSize}px`,
          lineHeight: lineHeight,
          fontFamily: "'Segoe UI', 'Tahoma', 'Arial', sans-serif",
          padding: "0",
          borderRadius: "0",
          border: `4px solid ${colors.primary}`,
          position: "relative",
          overflow: "hidden",
          width: `${contractWidth}px`,
          minWidth: `${contractWidth}px`,
          maxWidth: `${contractWidth}px`,
          height: `${contractHeight}px`,
          minHeight: `${contractHeight}px`,
          maxHeight: `${contractHeight}px`,
          boxSizing: "border-box",
        }}
      >
        {/* Decorative Border */}
        <div
          style={{
            position: "absolute",
            top: "8px",
            left: "8px",
            right: "8px",
            bottom: "8px",
            border: `2px solid ${colors.borderColor}`,
            pointerEvents: "none",
            borderRadius: "4px",
          }}
        />

        {/* Corner decorations */}
        {[
          { top: "4px", left: "4px", transform: "rotate(0deg)" },
          { top: "4px", right: "4px", transform: "rotate(90deg)" },
          { bottom: "4px", left: "4px", transform: "rotate(-90deg)" },
          { bottom: "4px", right: "4px", transform: "rotate(180deg)" },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: "24px",
              height: "24px",
              ...pos,
            }}
          >
            <svg viewBox="0 0 24 24" style={{ width: "100%", height: "100%" }}>
              <path d="M0 0 L24 0 L24 4 L4 4 L4 24 L0 24 Z" fill={colors.primary} />
              <path d="M6 6 L18 6 L18 8 L8 8 L8 18 L6 18 Z" fill={colors.secondary} opacity="0.5" />
            </svg>
          </div>
        ))}

        <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "16px 20px" }}>
          {/* Header Section */}
          <div
            style={{
              marginBottom: `${spacing}px`,
              padding: `${spacing + 4}px`,
              background: colors.headerBg,
              borderRadius: "8px",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {logoImage ? (
                <img
                  src={logoImage || "/placeholder.svg"}
                  alt="Logo"
                  crossOrigin="anonymous"
                  style={{
                    height: "40px",
                    width: "40px",
                    objectFit: "contain",
                    borderRadius: "6px",
                    border: "2px solid rgba(255,255,255,0.3)",
                  }}
                />
              ) : (
                <PrimeStateMiniLogo size={40} />
              )}

              <div style={{ textAlign: "center", flex: 1 }}>
                <h1 style={{ fontSize: `${titleFontSize}px`, fontWeight: "bold", color: "#fff", margin: 0 }}>
                  {title}
                </h1>
                <p
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: `${Math.max(7, baseFontSize - 2)}px`,
                    margin: "2px 0 0 0",
                  }}
                >
                  Prime State CFW - {isArabic ? "عقد رسمي" : "Official Contract"}
                </p>
              </div>

              {contractData?.secondPartyImage ? (
                <img
                  src={contractData.secondPartyImage || "/placeholder.svg"}
                  alt="Party"
                  crossOrigin="anonymous"
                  style={{
                    height: "40px",
                    width: "40px",
                    objectFit: "cover",
                    borderRadius: "6px",
                    border: "2px solid rgba(255,255,255,0.3)",
                  }}
                />
              ) : (
                <div style={{ width: "40px", height: "40px" }} />
              )}
            </div>

            {/* Contract Info */}
            <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: `${spacing}px` }}>
              {contractData?.contractNumber && (
                <span
                  style={{
                    fontSize: `${Math.max(7, baseFontSize - 2)}px`,
                    color: "#fff",
                    background: "rgba(255,255,255,0.2)",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  {isArabic ? `رقم: ${contractData.contractNumber}` : `No: ${contractData.contractNumber}`}
                </span>
              )}
              {contractHash && (
                <span
                  style={{
                    fontSize: `${Math.max(7, baseFontSize - 2)}px`,
                    fontFamily: "monospace",
                    color: "#fff",
                    background: "rgba(255,255,255,0.2)",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  #{contractHash}
                </span>
              )}
            </div>
          </div>

          {/* Parties Section */}
          {contractData && (contractData.firstPartyName || contractData.secondPartyName) && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: `${spacing}px`,
                marginBottom: `${spacing}px`,
                flexShrink: 0,
              }}
            >
              {[
                {
                  label: isArabic ? "الطرف الأول" : "First Party",
                  name: contractData.firstPartyName,
                  id: contractData.firstPartyId,
                  phone: contractData.firstPartyPhone,
                },
                {
                  label: isArabic ? "الطرف الثاني" : "Second Party",
                  name: contractData.secondPartyName,
                  id: contractData.secondPartyId,
                  phone: contractData.secondPartyPhone,
                },
              ]
                .filter((p) => p.name)
                .map((party, i) => (
                  <div
                    key={i}
                    style={{
                      padding: `${spacing}px`,
                      borderRadius: "6px",
                      backgroundColor: "#fff",
                      border: `2px solid ${colors.borderColor}`,
                      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                    }}
                  >
                    <h3
                      style={{
                        color: colors.primary,
                        fontWeight: "bold",
                        fontSize: `${Math.max(8, baseFontSize - 1)}px`,
                        marginBottom: "4px",
                        borderBottom: `1px solid ${colors.borderColor}`,
                        paddingBottom: "4px",
                      }}
                    >
                      {party.label}
                    </h3>
                    <div style={{ fontSize: `${Math.max(7, baseFontSize - 2)}px`, lineHeight: 1.4 }}>
                      <p style={{ margin: 0, fontWeight: "600" }}>{party.name}</p>
                      {party.id && (
                        <p style={{ color: "#6b7280", margin: "2px 0 0 0" }}>
                          {isArabic ? "الهوية:" : "ID:"} {party.id}
                        </p>
                      )}
                      {party.phone && (
                        <p style={{ color: "#6b7280", margin: "2px 0 0 0" }}>
                          {isArabic ? "هاتف:" : "Tel:"} {party.phone}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* Dates Section */}
          {contractData && (contractData.contractStartDate || contractData.contractEndDate) && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "24px",
                marginBottom: `${spacing}px`,
                padding: `${spacing}px`,
                background: "#fff",
                borderRadius: "6px",
                border: `1px solid ${colors.borderColor}`,
                flexShrink: 0,
              }}
            >
              {contractData.contractStartDate && (
                <div style={{ textAlign: "center" }}>
                  <span style={{ fontSize: `${Math.max(6, baseFontSize - 3)}px`, color: "#6b7280" }}>
                    {isArabic ? "تاريخ البداية" : "Start Date"}
                  </span>
                  <p
                    style={{
                      fontSize: `${baseFontSize}px`,
                      fontWeight: "600",
                      margin: "2px 0 0 0",
                      color: colors.primary,
                    }}
                  >
                    {contractData.contractStartDate}
                  </p>
                </div>
              )}
              {contractData.contractEndDate && (
                <div style={{ textAlign: "center" }}>
                  <span style={{ fontSize: `${Math.max(6, baseFontSize - 3)}px`, color: "#6b7280" }}>
                    {isArabic ? "تاريخ الانتهاء" : "End Date"}
                  </span>
                  <p
                    style={{
                      fontSize: `${baseFontSize}px`,
                      fontWeight: "600",
                      margin: "2px 0 0 0",
                      color: colors.primary,
                    }}
                  >
                    {contractData.contractEndDate}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Contract Content */}
          <div
            style={{
              flex: 1,
              overflow: "hidden",
              marginBottom: `${spacing}px`,
              padding: `${spacing + 2}px`,
              background: "#fff",
              borderRadius: "6px",
              border: `1px solid ${colors.borderColor}`,
            }}
          >
            <div style={{ fontSize: `${contentFontSize}px`, lineHeight: lineHeight }}>
              {textSegments.map((segment, index) => (
                <p
                  key={segment.id}
                  style={{
                    fontWeight: segment.isBold ? "bold" : "normal",
                    margin: `0 0 ${spacing}px 0`,
                    padding: `${spacing}px`,
                    backgroundColor: index % 2 === 0 ? colors.bg : "#fff",
                    borderRadius: "4px",
                    borderInlineStart: `3px solid ${colors.secondary}`,
                    whiteSpace: "pre-wrap",
                    wordWrap: "break-word",
                  }}
                >
                  {segment.text}
                </p>
              ))}
            </div>
          </div>

          {/* Footer Section with QR Code */}
          <div
            style={{
              flexShrink: 0,
              background: colors.headerBg,
              borderRadius: "8px",
              padding: `${spacing + 2}px`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {/* Signer Info */}
              <div style={{ color: "#fff" }}>
                <p style={{ fontSize: `${Math.max(6, baseFontSize - 3)}px`, opacity: 0.8, margin: 0 }}>
                  {isArabic ? "الموقّع" : "Signer"}
                </p>
                <p style={{ fontSize: `${baseFontSize + 1}px`, fontWeight: "bold", margin: "2px 0 0 0" }}>
                  {signerName || "---"}
                </p>
                <p style={{ fontSize: `${Math.max(6, baseFontSize - 3)}px`, opacity: 0.8, margin: "2px 0 0 0" }}>
                  {signerDate}
                </p>
              </div>

              {/* Stamp and Identity */}
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                {stampImage && (
                  <img
                    src={stampImage || "/placeholder.svg"}
                    alt="Stamp"
                    crossOrigin="anonymous"
                    style={{
                      height: "36px",
                      width: "36px",
                      objectFit: "contain",
                      borderRadius: "4px",
                      border: "2px solid rgba(255,255,255,0.3)",
                    }}
                  />
                )}
                {identityImage && (
                  <img
                    src={identityImage || "/placeholder.svg"}
                    alt="ID"
                    crossOrigin="anonymous"
                    style={{
                      height: "36px",
                      width: "36px",
                      objectFit: "cover",
                      borderRadius: "4px",
                      border: "2px solid rgba(255,255,255,0.3)",
                    }}
                  />
                )}
              </div>

              {/* QR Code */}
              <div style={{ textAlign: "center", background: "#fff", padding: "6px", borderRadius: "6px" }}>
                <QRCodeSVG
                  value={qrCodeData}
                  size={55}
                  level="M"
                  bgColor="#ffffff"
                  fgColor={colors.primary}
                  style={{ borderRadius: "4px" }}
                />
                <p style={{ fontSize: "6px", color: colors.primary, margin: "2px 0 0 0", fontWeight: "600" }}>
                  {isArabic ? "امسح للتحقق" : "Scan to verify"}
                </p>
              </div>
            </div>

            <div
              style={{
                textAlign: "center",
                marginTop: `${spacing}px`,
                paddingTop: `${spacing - 2}px`,
                borderTop: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <p
                style={{ fontSize: `${Math.max(6, baseFontSize - 3)}px`, color: "#fff", fontWeight: "600", margin: 0 }}
              >
                {isArabic ? "عقد إلكتروني رسمي - Prime State CFW" : "Official Electronic Contract - Prime State CFW"}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  },
)

ContractPreview.displayName = "ContractPreview"

export default ContractPreview
