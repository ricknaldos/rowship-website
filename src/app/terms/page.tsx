import Header from '@/components/Header/Header';
import styles from './terms.module.scss';

export default function TermsPage() {
  return (
    <>
      <Header currentPage="terms" />
      <main className={styles.terms}>
        <div className={styles.terms__container}>
          <h1 className={styles.terms__title}>Terms and Conditions</h1>

          <div className={styles.terms__content}>
            <p className={styles.terms__intro}>
              READ THESE TERMS AND CONDITIONS ("TERMS") CAREFULLY BEFORE USING THE SERVICES DESCRIBED HEREIN. BY UTILIZING THE WEBSITE LOCATED AT www.rowship.com ("WEBSITE"), YOU ACKNOWLEDGE THAT YOU HAVE READ THESE TERMS AND CONDITIONS AND THAT YOU AGREE TO BE BOUND BY THEM. IF YOU DO NOT AGREE TO ALL OF THE TERMS AND CONDITIONS OF THIS AGREEMENT, YOU ARE NOT AN AUTHORIZED USER OF THESE SERVICES AND YOU SHOULD NOT USE THIS WEBSITE.
            </p>

            <p className={styles.terms__intro}>
              Rowship RESERVES THE RIGHT TO CHANGE, MODIFY, ADD OR REMOVE PORTIONS OF THESE TERMS AT ANY TIME FOR ANY REASON. WE SUGGEST THAT YOU REVIEW THESE TERMS PERIODICALLY FOR CHANGES. SUCH CHANGES SHALL BE EFFECTIVE IMMEDIATELY UPON POSTING. YOU ACKNOWLEDGE THAT BY ACCESSING OUR WEBSITE AFTER WE HAVE POSTED CHANGES TO THESE TERMS, YOU ARE AGREEING TO THESE TERMS AS MODIFIED.
            </p>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Disclaimer</h2>
              <p className={styles.terms__text}>
                Nothing contained on this Website constitutes tax, accounting, regulatory, legal, insurance or investment advice. Neither the information, nor any opinion, contained on this Website constitutes a solicitation or offer by Rowship LLC or Rowship Inc. ("Rowship") or its affiliates to buy or sell any securities, futures, options or other financial instruments, nor shall any such security be offered or sold to any person in any jurisdiction in which such offer, solicitation, purchase, or sale would be unlawful under the securities laws of such jurisdiction. Decisions based on information contained on this Website are the sole responsibility of the visitor. In exchange for using this Website, the visitor agrees to indemnify and hold Rowship, its officers, directors, employees, affiliates, agents, licensors and suppliers harmless against any and all claims, losses, liability, costs and expenses (including but not limited to attorneys' fees) arising from your use of this Website, from your violation of these Terms or from any decisions that the visitor makes based on such information.
              </p>
              <p className={styles.terms__text}>
                The investments and strategies discussed in the Website may not be suitable for all investors and are not obligations of Rowship or its affiliates or guaranteed by Rowship or its affiliates. Rowship makes no representations that the contents are appropriate for use in all locations, or that the transactions, securities, products, instruments, or services discussed on this site are available or appropriate for sale or use in all jurisdictions or countries, or by all investors or counterparties. By making available information on the Website, Rowship does not represent that any investment vehicle is available or suitable for any particular user. All persons and entities accessing the Web Site do so on their own initiative and are responsible for compliance with applicable local laws and regulations.
              </p>
              <p className={styles.terms__text}>
                All investments involve risk and may lose value. The value of your investment can go down depending upon market conditions. Fixed income investments are subject to risk including interest rate, credit, market and issuer risk. Currency exchange rates may cause the value of an investment to go up or down. Alternative strategies involve higher risks than traditional investments, may not be tax efficient, and have higher fees than traditional investments; they may also be highly leveraged and engage in speculative investment techniques, which can magnify the potential for investment loss or gain.
              </p>
              <p className={styles.terms__text}>
                BEFORE ACQUIRING THE SHARES OF ANY INVESTMENT FUND BY PURCHASE OR EXCHANGE, IT IS YOUR RESPONSIBILITY TO READ THE FUND'S PROSPECTUS OR OFFERING MATERIALS. This Website is for information purposes only and is not intended to be relied upon as a forecast, research or investment advice. The information on this Website does not constitute a recommendation, offer or solicitation to buy or sell any securities or to adopt any investment strategy. Although this material is based upon information that Rowship considers reliable and endeavors to keep current, Rowship does not assure that this material is accurate, current or complete, and it should not be relied upon as such. Any opinions expressed on this Website may change as subsequent conditions vary. Past performance is no guarantee of future results.
              </p>
              <p className={styles.terms__text}>
                The information and services provided on this Website are provided "AS IS" and without warranties of any kind, either expressed or implied. To the fullest extent permissible pursuant to applicable law, Rowship disclaims all warranties, including, but not limited to, any warranty of non-infringement of third-party rights and any implied warranties of merchantability and fitness for a particular purpose. Rowship does not warrant, either expressly or impliedly, the accuracy or completeness of the information, text, graphics, links or other items contained on this Website and does not warrant that the functions contained in this Website will be uninterrupted or error-free, that defects will be corrected, or that the Website will be free of viruses or other harmful components. Rowship expressly disclaims all liability for errors and omissions in the materials on this Website and for the use or interpretation by others of information contained on the Website.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Fund and Advisor Disclosures</h2>
              <p className={styles.terms__text}>
                Investments in a Rowship product or fund are not bank deposits and are not insured or guaranteed by Rowship or the Federal Deposit Insurance Corporation, any other government agency or any bank. Please carefully consider a fund's investment objective, risks, charges and expenses before investing. For this and other information, call or write to Rowship for a free prospectus or view one online. Read it carefully before you invest or send money.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Trademarks, Copyrights and other Intellectual Property</h2>
              <p className={styles.terms__text}>
                All trademarks, service marks, trade names, and logos displayed on this Website are proprietary to Rowship and/or their respective owners. Nothing contained on this Website should be construed as granting, by implication, estoppel, or otherwise, any license or right to use any trademark displayed on this Website without the written permission of Rowship or such other third party that may own the trademark displayed on this Website. Your use of the trademarks displayed on this Website, except as provided herein, is strictly prohibited. The use of the images displayed on this Website by you, or anyone else authorized by you, is prohibited. Any unauthorized use of the images may violate copyright laws, trademark laws, and the laws of privacy and publicity, and communications, as well as other regulations and statutes. If you download any information from this Website, you agree that you will not copy it or remove or obscure any copyright or other notices or legends contained in any such information.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Links to Other Websites</h2>
              <p className={styles.terms__text}>
                Rowship may establish links between this Website and one or more websites operated by third parties. Rowship has no control over any such other websites, the contents therein or the products/services offered. The existence of any such links shall not constitute an endorsement of, or representation or warranty by Rowship regarding such websites, the contents of the websites, the products or services of the websites or the operators of the websites. Your access to and use of such linked websites is governed by the terms of use and privacy policies of those sites, and shall be at your own risk. Rowship disclaims responsibility for the privacy policies and customer information practices of third-party internet websites hyperlinked from our Website.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Links to Rowship from Other Websites</h2>
              <p className={styles.terms__text}>
                You shall not display hyperlinks on your websites to any website owned or operated by Rowship. If you desire to display on your website a hyperlink to a Rowship website, you must enter into a written agreement with Rowship governing such display. Access to any Rowship website does not authorize you to use any of Rowship's names, logos, trademarks or copyrighted material, and you agree not to do so without Rowship's express written consent. Requests to display hyperlinks on your websites to Rowship websites should be e-mailed to cheers@Rowship.com.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Transmissions to and From this Website</h2>
              <p className={styles.terms__text}>
                Electronic communications can be intercepted by third parties and, accordingly, transmissions to and from this Website may not be secure. Rowship shall be free to use, for any purpose, any ideas, concepts, know-how, or techniques provided by a website user to Rowship through this Website. Rowship makes no warranty to you regarding the security of the Website, including with regard to the ability of any unauthorized persons to access information received or transmitted by you through or from the Website. Rowship reserves the right to cease providing, or to change, this Website and content of such information (or any portion or feature thereof) at any time or frequency and without notice.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Jurisdiction and Governing Law</h2>
              <p className={styles.terms__text}>
                The information provided on this Website is not intended for distribution to, or use by, any person or entity in any jurisdiction or country where such distribution or use would be contrary to law or regulation or which would subject Rowship or its affiliates to any registration requirement within such jurisdiction or country. This Website will not be considered a solicitation for or offering of any investment product or service to any person in any jurisdiction where such solicitation or offering would be illegal. The laws of the State of Texas govern these Terms without regard to conflict of law provisions. If you take legal action relating to these Terms, you agree to file such action only in the Texas State Supreme Court located in Austin, TX, or the United States District Court for the Southern District of Texas, and you consent and submit to the personal jurisdiction of those courts for the purpose of litigating any action with Rowship, its affiliates or with any funds referenced in this site.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Limitation of Liability</h2>
              <p className={styles.terms__text}>
                ROWSHIP AND ITS AFFILIATES AND THEIR RESPECTIVE OFFICERS, DIRECTORS, EMPLOYEES OR AGENTS WILL NOT BE LIABLE TO YOU OR ANYONE ELSE FOR ANY DAMAGES OF ANY KIND, INCLUDING, BUT NOT LIMITED TO, DIRECT, CONSEQUENTIAL, INCIDENTAL, SPECIAL OR INDIRECT DAMAGES (INCLUDING BUT NOT LIMITED TO LOST PROFITS, TRADING LOSSES OR DAMAGES THAT RESULT FROM USE OR LOSS OF USE OF THIS WEBSITE), EVEN IF ROWSHIP HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES OR LOSSES, INCLUDING, WITHOUT LIMITATION, FROM THE USE OR ATTEMPTED USE OF THIS WEBSITE OR ANOTHER LINKED WEBSITE.
              </p>
              <p className={styles.terms__text}>
                IF YOU LIVE IN A STATE THAT DOES NOT ALLOW THE LIMITATION OR EXCLUSION OF LIABILITY OR INCIDENTAL OR CONSEQUENTIAL DAMAGES, OR IF YOU ACCESS THE WEBSITE SOLELY THROUGH AN ARRANGEMENT WITH YOUR EMPLOYER OR PLAN SPONSOR, SOME OR ALL OF THESE LIMITATIONS AND EXCLUSIONS MAY NOT APPLY TO YOU.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Timeliness of Content</h2>
              <p className={styles.terms__text}>
                All content on this Website is presented only as of the date published or indicated, and may be superseded by subsequent market events or for other reasons. In addition, you are responsible for setting the cache settings on your browser to ensure you are receiving the most recent data.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Prohibited Uses</h2>
              <p className={styles.terms__text}>
                Except as otherwise stated in these Terms or as expressly authorized by Rowship in writing, you may not:
              </p>
              <ul className={styles.terms__list}>
                <li>Use this Website in any manner that could damage or overburden any Rowship server, or any network connected to any Rowship server, as all servers have limited capacity and are used by many people;</li>
                <li>Use this Website in any manner that would interfere with another party's use of the Website;</li>
                <li>Include the term "Rowship," or any Rowship trademark or executive's name, or any variation of the foregoing, as a meta-tag, hidden textual element;</li>
                <li>Use any robot, spider, intelligent agent, other automatic device, or manual process to search, monitor or copy this Website or the reports, data, information, content, software, products services, or other materials on, generated by or obtained from this Website, whether through links or otherwise (collectively, "Materials"), without Rowship's permission, provided that generally available third-party web browsers may be used without such permission; or</li>
                <li>Use this Website or the Materials in any manner that could create impression of affiliation, sponsorship or endorsement by Rowship.</li>
              </ul>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>System Outages and Incomplete Transmissions</h2>
              <p className={styles.terms__text}>
                Internet software or transmission problems may produce inaccurate or incomplete copies of information and materials that may be downloaded and displayed on a user's computer. Rowship is not liable for any damages, changes, or omissions that occur during transmission of information and materials.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Termination</h2>
              <p className={styles.terms__text}>
                Rowship may terminate your access to the Website for any reason, without prior notice.
              </p>
            </section>

            <section className={styles.terms__section}>
              <h2 className={styles.terms__sectionTitle}>Waiver</h2>
              <p className={styles.terms__text}>
                No waiver by Rowship of any right under or term or provision of these Terms will be deemed a waiver of any other right, term, or provision of these Terms at the time of such waiver or a waiver of that or any other right, term, or provision of these Terms at any other time.
              </p>
            </section>

            <p className={styles.terms__copyright}>
              © 2024 Rowship, Inc. All rights reserved.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
