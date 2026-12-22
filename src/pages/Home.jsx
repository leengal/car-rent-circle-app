import heroImg from '../assets/images/Mask group.png';
import promiseImg from '../assets/images/promise-team.png';
import group9 from '../assets/images/Group 9.png';
import leaderImg from '../assets/images/image 23.png';
import trustRadiusImg from '../assets/images/image 26.png';
import getAppImg from '../assets/images/image 27.png';
import softwareAdviceImg from '../assets/images/image 31.png';
import championImg from '../assets/images/image 32.png';
import sourceForgeImg from '../assets/images/Vector.png';
import { FileText, Lightbulb, Inbox, PieChart } from 'lucide-react';
import workImg from '../assets/images/work.png';
import testimonialImg from '../assets/images/Rectangle 43.png';
import paypalImg from '../assets/images/image 22.png';
import { Play, ArrowLeft, ArrowRight } from 'lucide-react';
import solutionImg from '../assets/images/image 34.png';
import resourceImg1 from '../assets/images/Rectangle 45.png';
import resourceImg2 from '../assets/images/Rectangle 46.png';
import resourceImg3 from '../assets/images/Rectangle 47.png';

export default function Home() {
  return (
    <div>
      {/* ===== Hero Section ===== */}
      <section className="bg-[#F4FDFE] pt-20 pb-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            A powerful online engagement tool
            <br />
            that’s intuitive and simple to use.
          </h1>
          <p className="text-sm md:text-base text-gray-500 mt-4 max-w-xl mx-auto">
            With stellar one-click reports and unmatched support, see how
            Circle will make a difference in your business.
          </p>

          <button className="mt-6 bg-[#00C2CB] hover:bg-[#00AAB2] text-white text-sm font-medium px-6 py-3 rounded transition inline-flex items-center gap-2">
            Get started free
            <span>→</span>
          </button>
        </div>

        <div className="max-w-4xl mx-auto mt-12">
          <img
            src={heroImg}
            alt="Team"
            className="w-full max-w-2xl mx-auto"
          />
        </div>
      </section>

      {/* ===== Trusted By ===== */}
      <section className="py-16 px-6 text-center bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-[11px] font-semibold tracking-widest text-[#00C2CB] uppercase">
            Our Customers
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mt-2">
            Trusted by 100,000+ customers in 90+ countries
          </h2>

          <div className="flex items-center justify-center gap-8 mt-8">
            <img
              src={group9}
              alt="Company Logos"
              className="w-[900px] max-w-full h-auto mx-auto"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-xs text-gray-600">
            <span className="flex items-center gap-1">
              <span className="text-[#00C2CB] font-bold">✓</span>
              <span>
                <strong className="text-[#00C2CB]">18281</strong> signed up last month
              </span>
            </span>
            <span className="flex items-center gap-1">
              <span className="text-[#00C2CB] font-bold">✓</span>
              <span>
                <strong className="text-[#00C2CB]">GDPR- & CCPA</strong>-ready
              </span>
            </span>
            <span className="flex items-center gap-1">
              <span className="text-[#00C2CB] font-bold">✓</span>
              <span>
                <strong className="text-[#00C2CB]">Leader@G2</strong> Summer
              </span>
            </span>
          </div>
        </div>
      </section>

           {/* ===== Tool Built for People (Our Promise) ===== */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          {/* الخط الفاصل */}
          <div className="border-t border-gray-100 mb-20" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            {/* النص */}
            <div className="max-w-sm">
              <span className="inline-block bg-[#E6F9FA] text-[#00C2CB] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded">
                Our Promise
              </span>

              <h2 className="text-2xl md:text-[32px] text-gray-900 mt-5 leading-snug">
                <span className="font-normal">Tool</span>{' '}
                <span className="font-bold">built</span>{' '}
                <span className="font-bold">for people.</span>
              </h2>

              <p className="text-[18px] text-gray-500 mt-5 leading-7">
                Whether you want to edit your Google Docs,
                <br />
                resolve Jira issues, or collaborate over Zoom.
              </p>

              <p className="text-[18px] text-gray-500 mt-5 leading-7">
                Circle has 100+ integrations with tools you
                <br />
                already use and love.
              </p>

              <button className="mt-8 bg-[#00C2CB] hover:bg-[#00AAB2] text-white text-sm font-medium px-6 py-3 rounded transition">
                Get started free
              </button>
            </div>

            {/* الصورة - بدون أي تعديل على حجمها أو مكانها */}
            <div className="flex justify-center md:justify-end">
              <img
                src={promiseImg}
                alt="Tool built for people"
                className="w-full max-w-lg rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

            {/* ===== Awards Section ===== */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <span className="inline-block bg-[#E6F9FA] text-[#00C2CB] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded">
            Awards
          </span>

          {/* Title */}
          <h2 className="text-2xl md:text-[28px] text-gray-900 mt-3">
            An <span className="font-bold">award winning</span> platform,{' '}
            <span className="font-bold">loved by customers.</span>
          </h2>

          {/* Grid 6 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 text-center">
            {/* Card 1 */}
            <div className="bg-[#FFF5F3] rounded-lg p-8 flex flex-col items-center justify-center">
              <img src={leaderImg} alt="Leader Winter 2022" className="h-20 object-contain" />
              <p className="text-sm font-semibold text-gray-800 mt-6 leading-snug">
                Market leader across
                <br />
                18 categories
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#FDF2FA] rounded-lg p-8 flex flex-col items-center justify-center">
              <img src={trustRadiusImg} alt="Most Loved 2021" className="h-20 object-contain" />
              <p className="text-sm font-semibold text-gray-800 mt-6 leading-snug">
                Most loved SaaS tool
                <br />
                in 2021
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#F0FDFA] rounded-lg p-8 flex flex-col items-center justify-center">
              <img src={getAppImg} alt="Category leader 2022" className="h-20 object-contain" />
              <p className="text-sm font-semibold text-gray-800 mt-6 leading-snug">
                Category leader in
                <br />
                2022
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-[#F5F3FF] rounded-lg p-8 flex flex-col items-center justify-center">
              <img src={softwareAdviceImg} alt="Most recommended 2021" className="h-20 object-contain" />
              <p className="text-sm font-semibold text-gray-800 mt-6 leading-snug">
                Most recommended
                <br />
                tool in 2021
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-[#FFFBEB] rounded-lg p-8 flex flex-col items-center justify-center">
              <img src={championImg} alt="Champion survey 2022" className="h-20 object-contain" />
              <p className="text-sm font-semibold text-gray-800 mt-6 leading-snug">
                Champion in survey
                <br />
                tool 2022
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-[#FFF1E6] rounded-lg p-8 flex flex-col items-center justify-center">
              <img src={sourceForgeImg} alt="Top performer 2021" className="h-20 object-contain" />
              <p className="text-sm font-semibold text-gray-800 mt-6 leading-snug">
                Top performer spring
                <br />
                2021
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* ===== Easy for beginners. Powerful for experts. ===== */}
      <section className="bg-white">
        {/* Title */}
        <div className="text-center pt-20 pb-10 px-6">
          <span className="inline-block bg-[#E6F9FA] text-[#00C2CB] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded">
            Built For People
          </span>
          <h2 className="text-2xl md:text-[28px] text-gray-900 mt-3">
            <span className="font-bold">Easy</span> for beginners.{' '}
            <span className="font-bold">Powerful</span> for experts.
          </h2>
        </div>

        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-4 text-sm font-medium border-b border-gray-100">
            {/* Create - Active */}
            <button className="flex items-center justify-center gap-2 py-4 text-[#00C2CB] border-b-2 border-[#00C2CB]">
              <FileText size={18} /> Create
            </button>
            {/* Distribute */}
            <button className="flex items-center justify-center gap-2 py-4 text-gray-300">
              <Lightbulb size={18} /> Distribute
            </button>
            {/* Collect */}
            <button className="flex items-center justify-center gap-2 py-4 text-gray-300">
              <Inbox size={18} /> Collect
            </button>
            {/* Analyze */}
            <button className="flex items-center justify-center gap-2 py-4 text-gray-300">
              <PieChart size={18} /> Analyze
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-[#F4FDFE] py-16 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <h3 className="text-2xl md:text-[32px] font-bold text-gray-900 ">Create</h3>

              <h4 className="text-sm md:text-[20px] font-semibold text-gray-900 mt-3">
                Advanced research software
              </h4>

              <p className="text-sm md:text-[16px] text-gray-500 mt-3 leading-relaxed max-w-md">
                Ask the right questions and get the answers you need with the
                most secure and collaborative survey platform on the market
                featuring powerful logic, sophisticated analytics, and built-in
                automation and integration.
              </p>

              <button className="mt-6 bg-[#00C2CB] hover:bg-[#00AAB2] text-white text-sm font-medium px-5 py-2.5 rounded transition">
                Get started for free
              </button>
            </div>

            {/* Image */}
            <div className="flex justify-center md:justify-end">
              <img
                src={workImg}
                alt="Create"
                className="w-full max-w-md rounded-lg object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      

            {/* ===== Testimonials Section ===== */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* أزرار التنقل */}
          <div className="flex items-center justify-end gap-2 mb-8">
            <button className="w-6 h-6 rounded-full bg-[#D1F2F5] text-white flex items-center justify-center">
              <ArrowLeft size={12} />
            </button>
            <button className="w-6 h-6 rounded-full bg-[#00C2CB] text-white flex items-center justify-center">
              <ArrowRight size={12} />
            </button>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            {/* 1. النص */}
            <div className="w-full md:w-56 shrink-0">
              <span className="inline-block bg-[#E6F9FA] text-[#00C2CB] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded">
                Testimonials
              </span>

              <h2 className="text-2xl text-gray-900 mt-4 leading-snug">
                See how
                <br />
                customers
                <br />
                <span className="font-bold">drive impact</span>
              </h2>

              <button className="mt-6 bg-[#00C2CB] hover:bg-[#00AAB2] text-white text-sm font-medium px-5 py-2.5 rounded transition">
                See case studies
              </button>
            </div>

            {/* 2. الصورة + الكارد */}
            <div className="relative flex-1 flex justify-center">
              <div className="relative w-[420px]">
                {/* الصورة - بدون تعديل */}
                <img
                  src={testimonialImg}
                  alt="Customer testimonial"
                  className="w-full h-[460px] object-cover"
                />

                {/* زر التشغيل */}
                <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#00C2CB] flex items-center justify-center text-white shadow-lg">
                  <Play size={22} fill="white" className="ml-1" />
                </button>

                {/* كارد PayPal - أكبر ونازل أكثر */}
                <div className="absolute top-[45%] left-full -ml-6 w-96 bg-[#EFFCFD] p-6">
                  <img src={paypalImg} alt="PayPal" className="h-6 w-auto" />

                  <p className="text-sm md:text-[16px] text-gray-600 mt-4 leading-relaxed">
                    "I used to have a bunch of different
                    <br></br>  tools I had to pay for,
                    with Circle you  <br></br>get everything in one bundle."
                  </p>

                  <div className="mt-5">
                    <p className="text-sm font-bold text-gray-900">Michel Dedrick</p>
                    <p className="text-xs text-gray-500">
                      Senior Conversion Optimizer
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. مساحة فارغة */}
            <div className="hidden md:block w-56 shrink-0" />
          </div>
        </div>
      </section>

            {/* ===== Looking for a solution Section ===== */}
            {/* ===== Looking for a solution Section ===== */}
      <section className="bg-white pt-10 pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* الخط الفاصل فوق */}
          <div className="border-t border-gray-100 mb-16" />
          ...

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* النص (يسار) */}
            <div>
              <h2 className="text-2xl md:text-[32px] text-gray-900 leading-snug">
                Looking for a <span className="font-bold">solution</span>
                <br />
                for your business?
              </h2>

              <p className="text-sm md:text-base text-gray-500 mt-4 leading-relaxed max-w-md">
                Check out Sogolytics enterprise feedback and
                <br />
                experience management platform.
              </p>

              {/* الأزرار */}
              <div className="flex flex-wrap items-center gap-4 mt-8">
                <button className="bg-[#00C2CB] hover:bg-[#00AAB2] text-white text-sm font-medium px-6 py-3 rounded transition">
                  Learn more
                </button>
                <button className="border border-[#00C2CB] text-[#00C2CB] hover:bg-[#00C2CB] hover:text-white text-sm font-medium px-6 py-3 rounded transition">
                  Schedule a consultation
                </button>
              </div>
            </div>

            {/* الصورة (يمين) */}
            <div className="flex justify-center md:justify-end">
              <img
                src={solutionImg}
                alt="Looking for a solution"
                className="w-full max-w-md object-cover"
              />
            </div>
          </div>

          {/* الخط الفاصل تحت */}
          <div className="border-t border-gray-100 mt-24" />
        </div>
      </section>

            {/* ===== Resources Section ===== */}
      <section className="relative bg-white pt-24 pb-32 px-6">
        {/* الخلفية الزرقاء الفاتحة اللي تبدأ من نص الكروت */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#EFFCFD]" />

        <div className="relative max-w-5xl mx-auto">
          {/* العنوان */}
          <div className="text-center mb-12">
            <span className="inline-block bg-[#E6F9FA] text-[#00C2CB] text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded">
              Resources
            </span>

            <h2 className="text-2xl md:text-[30px] text-gray-900 mt-3">
              Stay in the <span className="font-bold">know</span>
            </h2>
          </div>

          {/* الكروت */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-5 shadow-sm">
              <img
                src={resourceImg1}
                alt="Resource 1"
                className="w-full h-40 object-cover rounded"
              />

              <h3 className="text-sm font-bold text-gray-900 mt-5 leading-snug">
                Excepteur sint occaecat cupidatat
                <br />
                non proident
              </h3>

              <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos
              </p>

              <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci veli
              </p>

              <button className="mt-5 bg-[#00C2CB] hover:bg-[#00AAB2] text-white text-xs font-medium px-4 py-2 rounded transition">
                Read more
              </button>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-5 shadow-sm">
              <img
                src={resourceImg2}
                alt="Resource 2"
                className="w-full h-40 object-cover rounded"
              />

              <h3 className="text-sm font-bold text-gray-900 mt-5 leading-snug">
                Quis nostrum exercitationem ullam
                <br />
                corporis suscipit laboriosam
              </h3>

              <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.
              </p>

              <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                nisi ut aliquid ex ea commodi consequatur autem vel eum iure reprehenderit
              </p>

              <button className="mt-5 bg-[#00C2CB] hover:bg-[#00AAB2] text-white text-xs font-medium px-4 py-2 rounded transition">
                Read more
              </button>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-5 shadow-sm">
              <img
                src={resourceImg3}
                alt="Resource 3"
                className="w-full h-40 object-cover rounded"
              />

              <h3 className="text-sm font-bold text-gray-900 mt-5 leading-snug">
                Lorem ipsum dolor sit amet,
                <br />
                consectetur adipiscing elit.
              </h3>

              <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                Coluptatem accusantium doloremque laudantium, totam rem aperiam
              </p>

              <p className="text-xs text-gray-500 mt-3 leading-relaxed">
                Aaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
              </p>

              <button className="mt-5 bg-[#00C2CB] hover:bg-[#00AAB2] text-white text-xs font-medium px-4 py-2 rounded transition">
                Read more
              </button>
            </div>
          </div>
        </div>
      </section>



      






    </div>
  );
}