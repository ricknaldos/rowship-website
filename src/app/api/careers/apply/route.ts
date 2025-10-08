import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      jobId,
      jobTitle,
      name,
      email,
      linkedIn,
      github,
      repositoryUrl,
      videoUrl,
      additionalNotes,
    } = body;

    // Validate required fields
    if (!name || !email || !repositoryUrl || !videoUrl) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Here you can:
    // 1. Send an email to careers@rowship.com with the application details
    // 2. Save to a database
    // 3. Send to a third-party service (Airtable, Notion, etc.)

    // For now, we'll log the application (you can replace this with actual email/database logic)
    console.log('New job application received:', {
      jobId,
      jobTitle,
      name,
      email,
      linkedIn,
      github,
      repositoryUrl,
      videoUrl,
      additionalNotes,
      timestamp: new Date().toISOString(),
    });

    // TODO: Implement email sending
    // Example with a service like Resend, SendGrid, or AWS SES:
    /*
    await sendEmail({
      to: 'careers@rowship.com',
      subject: `New Application: ${jobTitle} - ${name}`,
      html: `
        <h2>New Job Application</h2>
        <p><strong>Position:</strong> ${jobTitle}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${linkedIn ? `<p><strong>LinkedIn:</strong> ${linkedIn}</p>` : ''}
        ${github ? `<p><strong>GitHub:</strong> ${github}</p>` : ''}
        <p><strong>Repository:</strong> ${repositoryUrl}</p>
        <p><strong>Video:</strong> ${videoUrl}</p>
        ${additionalNotes ? `<p><strong>Notes:</strong> ${additionalNotes}</p>` : ''}
      `,
    });
    */

    return NextResponse.json(
      { message: 'Application submitted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing application:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
