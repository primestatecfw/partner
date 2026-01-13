"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Download, FileText, Shield, Handshake } from "lucide-react"
import { Button } from "@/components/ui/button"
import type React from "react"

const ContractArticle = ({ number, title, content }: { number: number; title: string; content: React.ReactNode }) => (
  <div className="space-y-3">
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
        {number}
      </div>
      <div className="flex-grow">
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <div className="text-sm text-muted-foreground leading-relaxed space-y-2">{content}</div>
      </div>
    </div>
    <Separator className="mt-4" />
  </div>
)

const BulletPoint = ({ text }: { text: string }) => (
  <div className="flex items-start gap-3 text-sm">
    <span className="text-primary mt-1 flex-shrink-0">•</span>
    <span>{text}</span>
  </div>
)

export default function ContractPageClient() {
  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    const element = document.getElementById("contract-content")
    if (element) {
      const printWindow = window.open("", "", "width=800,height=600")
      if (printWindow) {
        printWindow.document.write(element.innerHTML)
        printWindow.document.close()
        printWindow.print()
      }
    }
  }

  return (
    <main className="min-h-screen bg-background py-8">
      <div className="container max-w-4xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-8 text-center space-y-4">
          <div className="flex justify-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <div className="p-3 rounded-xl bg-primary/10">
              <Handshake className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">عقد شراكة رسمية</h1>
          <p className="text-lg text-muted-foreground">اتفاقية رسمية بين الطرفين</p>
        </div>

        {/* Main Contract Card */}
        <Card className="shadow-lg border-primary/20 mb-8" id="contract-content">
          <CardHeader className="bg-primary/5 border-b">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-primary mb-2">الطرف الأول</p>
                <p className="text-lg font-bold text-foreground">Prime State CFW</p>
                <p className="text-sm text-muted-foreground">الممثل: Talal ALOtaibi</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm font-semibold text-primary mb-2">الطرف الثاني</p>
                <p className="text-lg font-bold text-foreground">متجر الخدمات البرمجية</p>
                <p className="text-sm text-muted-foreground">الممثل: Sultan</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-8 space-y-6">
            {/* Article 1 */}
            <ContractArticle
              number={1}
              title="موضوع العقد"
              content={
                <div className="space-y-2">
                  <p>يهدف هذا العقد لتأسيس شراكة رسمية بين الطرفين لتقديم خدمات برمجية ودعم فني للسيرفر، بما يشمل:</p>
                  <BulletPoint text="تطوير سكربتات مخصصة" />
                  <BulletPoint text="توفير مبرمجين مؤهلين للصيانة والتطوير" />
                  <BulletPoint text="تقديم الدعم الفني والتقني عند الحاجة" />
                  <BulletPoint text="التعاون والترويج المشترك حسب الاتفاق" />
                </div>
              }
            />

            {/* Article 2 */}
            <ContractArticle
              number={2}
              title="التزامات المتجر"
              content={
                <div className="space-y-2">
                  <BulletPoint text="تقديم سكربتات أصلية وعالية الجودة" />
                  <BulletPoint text="توفير مبرمجين حسب الحاجة" />
                  <BulletPoint text="الالتزام بالمواعيد المتفق عليها" />
                  <BulletPoint text="تحمل المسؤولية عن أي ضرر ناتج عن أعماله أو برمجياته" />
                </div>
              }
            />

            {/* Article 3 */}
            <ContractArticle
              number={3}
              title="التزامات السيرفر"
              content={
                <div className="space-y-2">
                  <BulletPoint text="توفير بيئة اختبار ودعم فني لتجربة السكربتات" />
                  <BulletPoint text="التعاون والتنسيق الكامل مع المتجر لتنفيذ الطلبات" />
                </div>
              }
            />

            {/* Article 4 */}
            <ContractArticle
              number={4}
              title="الضرر والمسؤولية"
              content={
                <div className="space-y-2">
                  <p>يُقصد بالضرر أي ضرر مباشر أو غير مباشر، بما في ذلك:</p>
                  <BulletPoint text="تعطيل السيرفر" />
                  <BulletPoint text="اختراق البيانات" />
                  <BulletPoint text="تسريب معلومات حساسة" />
                  <BulletPoint text="خسائر مالية أو توقف الخدمات" />
                  <p className="pt-2">ويتحمل الطرف المتسبب كامل المسؤولية القانونية.</p>
                </div>
              }
            />

            {/* Article 5 */}
            <ContractArticle
              number={5}
              title="السرية والملكية الفكرية"
              content={
                <div className="space-y-2">
                  <BulletPoint text="يُمنع إفشاء أي معلومات تخص السيرفر أو المشاريع" />
                  <BulletPoint text="جميع السكربتات والكود مخصصة للسيرفر فقط، ولا يجوز إعادة بيعها أو توزيعها دون موافقة كتابية" />
                </div>
              }
            />

            {/* Article 6 */}
            <ContractArticle
              number={6}
              title="آلية الطلب والتوثيق"
              content={
                <div className="space-y-2">
                  <BulletPoint text="جميع الطلبات الرسمية تتم عبر روم مخصص في Discord" />
                  <BulletPoint text="المحادثات والاعتمادات في الروم تعتبر وثائق رسمية ملزمة" />
                  <BulletPoint text="أي طلب غير موثق لا يعتبر ملزمًا للطرف الثاني" />
                </div>
              }
            />

            {/* Article 7 */}
            <ContractArticle
              number={7}
              title="مدة العقد والتجديد"
              content={
                <p>
                  العقد غير محدد المدة ويُجدد سنويًا تلقائيًا، ما لم يُبلغ أحد الطرفين كتابيًا برغبته في إنهاء الشراكة قبل 30
                  يومًا من نهاية السنة.
                </p>
              }
            />

            {/* Article 8 */}
            <ContractArticle
              number={8}
              title="إنهاء الشراكة"
              content={
                <div className="space-y-2">
                  <BulletPoint text="يحق لأي طرف إنهاء العقد عند الإخلال بأي بند مع إشعار كتابي مسبق 30 يومًا" />
                  <BulletPoint text="تظل الالتزامات المتعلقة بالسرية وحقوق الملكية الفكرية سارية بعد الإنهاء" />
                </div>
              }
            />

            {/* Article 9 */}
            <ContractArticle
              number={9}
              title="حل النزاعات"
              content={<p>تُحل النزاعات أولًا بالطرق الودية، وإذا تعذر، يتم اللجوء للجهة القضائية المختصة.</p>}
            />

            {/* Article 10 */}
            <ContractArticle
              number={10}
              title="أحكام عامة"
              content={
                <div className="space-y-2">
                  <BulletPoint text="يمثل هذا العقد الاتفاق الكامل بين الطرفين ويلغي أي اتفاقيات سابقة" />
                  <BulletPoint text="لا يجوز تعديله إلا بموافقة كتابية موقعة من الطرفين" />
                  <BulletPoint text="أي إخلال بأي بند يعد سببًا قانونيًا لإنهاء العقد وفرض العقوبات المتفق عليها" />
                </div>
              }
            />

            {/* Signature Section */}
            <div className="pt-8 space-y-8">
              <Separator />
              <h3 className="text-lg font-bold text-foreground text-center">التوقيعات</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-8">
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-4">الطرف الأول (Prime State CFW)</p>
                    <div className="h-24 border-b border-foreground/40"></div>
                    <p className="text-xs text-muted-foreground mt-2">التوقيع</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">التاريخ: ___ / ___ / 20__</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-4">الطرف الثاني (المتجر)</p>
                    <div className="h-24 border-b border-foreground/40"></div>
                    <p className="text-xs text-muted-foreground mt-2">التوقيع</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">التاريخ: ___ / ___ / 20__</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button onClick={handlePrint} variant="outline" size="lg" className="gap-2 bg-transparent">
            <FileText className="w-4 h-4" />
            طباعة العقد
          </Button>
          <Button onClick={handleDownload} size="lg" className="gap-2">
            <Download className="w-4 h-4" />
            تحميل العقد
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground py-4 border-t">
          <p>تم إنشاء هذا العقد بطريقة احترافية وقانونية</p>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            background: white;
            color: black;
          }
          button {
            display: none;
          }
        }
      `}</style>
    </main>
  )
}
