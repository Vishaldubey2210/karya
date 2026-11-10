/**
 * E2E Integration Test: Website & Admin Portal -> Unified CRM Bridge
 */
import { getCrmAdminToken, getCrmLeads, createCrmLead, logWebsiteActivity } from '../lib/crm-bridge';

async function main() {
  console.log('🔗 Testing Karyasaarthi Website <-> Unified CRM Bridge Connection...\n');

  try {
    // 1. Test JWT Admin Token generation
    console.log('1. Requesting Admin JWT Token from CRM Backend...');
    const token = await getCrmAdminToken();
    console.log(`✅ Token received: ${token.substring(0, 35)}...`);

    // 2. Test Fetching Leads
    console.log('\n2. Fetching Leads for Admin CRM Dashboard...');
    const leadsData = await getCrmLeads('limit=5');
    console.log(`✅ Leads fetched successfully:`);
    console.log(`   Total Leads in CRM: ${leadsData.total}`);
    console.log(`   Stage Counts: ${JSON.stringify(leadsData.stageCounts)}`);
    console.log(`   By Source: ${JSON.stringify(leadsData.bySource)}`);
    if (leadsData.leads.length > 0) {
      console.log(`   First Lead: ${leadsData.leads[0].name} (${leadsData.leads[0].stage}) - ₹${leadsData.leads[0].budget || 0}`);
    }

    // 3. Test Ingesting Lead from Website
    console.log('\n3. Ingesting New Lead from Website (Dr. Ananya Sen)...');
    const newLeadRes = await createCrmLead({
      name: 'Dr. Ananya Sen',
      email: 'ananya.sen.phd@gmail.com',
      phone: '+919811223344',
      source: 'website',
      service_interest: 'IEEE Conference Paper Review & Publication',
      budget: 35000,
      stage: 'new',
      priority: 'high',
      segment: 'corporate',
      notes: 'Submitted via www.karyasaarthi.com contact form',
      next_followup: new Date(Date.now() + 86400000 * 2).toISOString(),
    });
    console.log(`✅ Lead ingested into CRM:`);
    console.log(`   ID: ${newLeadRes.lead.id}`);
    console.log(`   Name: ${newLeadRes.lead.name}`);
    console.log(`   Stage: ${newLeadRes.lead.stage}`);
    console.log(`   Person ID: ${newLeadRes.lead.person_id}`);

    // 4. Test Logging Real-Time Website Activity
    console.log('\n4. Logging Real-Time Visitor Activity from www.karyasaarthi.com...');
    const actRes = await logWebsiteActivity({
      page: '/services/academic-thesis',
      action: 'CTA_CLICK',
      visitorId: 'vis_nextjs_bridge_test',
      sessionId: 'ses_bridge_7721',
      email: 'ananya.sen.phd@gmail.com',
      phone: '+919811223344',
      name: 'Dr. Ananya Sen',
      metadata: {
        cta: 'Book 1-on-1 Consultation',
        domain: 'www.karyasaarthi.com',
        browser: 'Next.js Server',
      },
    });
    console.log(`✅ Activity logged in CRM:`);
    console.log(`   Success: ${actRes.success}`);
    console.log(`   Interaction ID: ${actRes.interactionId}`);
    console.log(`   Person ID: ${actRes.personId}`);

    console.log('\n🎉 ALL WEBSITE <-> CRM BRIDGE INTEGRATION TESTS PASSED! 🎉\n');
  } catch (err: any) {
    console.error('❌ Bridge connection error:', err.message);
    process.exit(1);
  }
}

main();

